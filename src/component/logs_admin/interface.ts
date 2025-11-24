export const init:log = {
    name: "",
    status: "",
    region: "",
    started: new Date(),
    ended: new Date(),
    order_type: "",
    note: "",
    deliverables: 0,
    extraDeliverables: 0,
    isStatus: true,
}

export interface log {
    name: String,
    status: String,
    region: String,
    started: Date,
    ended: Date,
    order_type: String,
    note: String,
    deliverables: Number,
    extraDeliverables: Number,
    isStatus: Boolean,
}