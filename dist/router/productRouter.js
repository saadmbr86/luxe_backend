"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authorization_1 = __importDefault(require("../middlewares/authorization"));
const productController_1 = __importDefault(require("../controller/productController"));
const productRouter = express_1.default.Router();
productRouter.get("/", productController_1.default.query);
productRouter.post("/", authorization_1.default.admin, productController_1.default.create);
productRouter.put("/:id", authorization_1.default.admin, productController_1.default.update);
productRouter.delete("/:id", authorization_1.default.admin, productController_1.default.delete);
exports.default = productRouter;
//# sourceMappingURL=productRouter.js.map