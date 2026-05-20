"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CustomError extends Error {
    status;
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}
exports.default = CustomError;
//# sourceMappingURL=customError.js.map