import { Types, Document } from "mongoose";
export declare namespace IProduct {
    interface Image {
        id: string;
        url: string;
    }
    interface Create {
        name: string;
        price: number;
        category: string;
        badge: string;
        shortDesc: string;
        longDesc: string;
        image: Image;
        features: string;
    }
    interface Doc extends Create, Document {
    }
    interface Update {
        name?: string;
        price?: number;
        category?: string;
        badge?: string;
        shortDesc?: string;
        longDesc?: string;
        image?: Image;
        features?: string;
    }
    interface Delete {
        id: string | Types.ObjectId;
    }
    interface Query {
        id?: string | Types.ObjectId;
        category?: string;
    }
}
//# sourceMappingURL=IProduct.d.ts.map