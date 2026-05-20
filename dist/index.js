"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./router/routes"));
const mongodb_1 = __importDefault(require("./config/mongodb"));
const cors_1 = __importDefault(require("cors"));
const socket_service_1 = require("./services/socket.service");
const adminRepo_1 = __importDefault(require("./repositories/adminRepo"));
const admin_model_1 = __importDefault(require("./models/admin.model"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.get("/", async (req, res) => {
    const existingAdmin = await admin_model_1.default.findOneAndDelete({ email: "admin@luxe.com" });
    await adminRepo_1.default.register({
        email: "sk8613013@gmail.com",
        password: "12345678",
    });
    res.json({ message: "running", success: true });
});
app.use("/api/v1", routes_1.default);
(0, mongodb_1.default)()
    .then(() => {
    const server = app.listen(process.env.PORT || 3001, () => {
        console.log(`server is running on port ${process.env.PORT || 3001}`);
    });
    (0, socket_service_1.initSocket)(server);
})
    .catch((err) => {
    console.log(err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map