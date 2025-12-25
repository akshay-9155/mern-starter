// repositories/base.repository.js

export class BaseRepository {
    constructor(model) {
        if (!model) {
            throw new Error("BaseRepository requires a mongoose model");
        }
        this.model = model;
    }

    // ---------- CREATE ----------

    async create(data, { session } = {}) {
        const [doc] = await this.model.create([data], { session });
        return doc;
    }

    async insertMany(dataArray, { session } = {}) {
        return this.model.insertMany(dataArray, { session });
    }

    // ---------- READ ----------

    _applySoftDeleteFilter(filter, includeDeleted) {
        if (includeDeleted) return filter;
        return { ...filter, isDeleted: { $ne: true } };
    }

    async findById(id, options = {}) {
        const filter = this._applySoftDeleteFilter(
            { _id: id },
            options.includeDeleted
        );

        return this.model.findOne(filter);
    }

    async findOne(filter = {}, options = {}) {
        const finalFilter = this._applySoftDeleteFilter(
            filter,
            options.includeDeleted
        );

        return this.model.findOne(finalFilter);
    }

    async find(
        filter = {},
        {
            includeDeleted = false,
            limit = 50,
            skip = 0,
            sort = { createdAt: -1 },
            projection = null
        } = {}
    ) {
        const finalFilter = this._applySoftDeleteFilter(filter, includeDeleted);

        return this.model
            .find(finalFilter, projection)
            .sort(sort)
            .skip(skip)
            .limit(limit);
    }

    async count(filter = {}, options = {}) {
        const finalFilter = this._applySoftDeleteFilter(
            filter,
            options.includeDeleted
        );

        return this.model.countDocuments(finalFilter);
    }

    // ---------- UPDATE ----------

    async updateById(id, update, { session } = {}) {
        return this.model.findOneAndUpdate(
            { _id: id, isDeleted: { $ne: true } },
            update,
            { new: true, session }
        );
    }

    async updateOne(filter, update, { session } = {}) {
        const finalFilter = this._applySoftDeleteFilter(filter, false);

        return this.model.findOneAndUpdate(finalFilter, update, {
            new: true,
            session
        });
    }

    // ---------- DELETE ----------

    async softDeleteById(id, { session } = {}) {
        return this.model.findByIdAndUpdate(
            id,
            { isDeleted: true, deletedAt: new Date() },
            { new: true, session }
        );
    }

    async restoreById(id, { session } = {}) {
        return this.model.findByIdAndUpdate(
            id,
            { isDeleted: false, deletedAt: null },
            { new: true, session }
        );
    }

    async hardDeleteById(id, { session } = {}) {
        return this.model.findByIdAndDelete(id, { session });
    }

    // ---------- TRANSACTION ----------

    async withTransaction(work) {
        const session = await this.model.db.startSession();
        try {
            return await session.withTransaction(() => work(session));
        } finally {
            session.endSession();
        }
    }
}