import express from "express";
import { authenticateRequest, authenticateRequestRead } from "../middleware/auth.middleware.js";
import { upload, createListingValidator } from "../middleware/market.middleware.js";
import { getProductCardController, createListingController, getListingController, getCategoriesController, getMyListingsController, createMarketConversationController, 
    getMarketConversationByListingIdController, deleteListingController } from "../controllers/market.controller.js";
// import { reserveListingController, getListingReservationController } from "../controllers/reservation.controller.js";

const marketRouter = express.Router();

marketRouter.get("/", authenticateRequestRead, getProductCardController)
marketRouter.post("/", authenticateRequest, upload.single("image"), createListingValidator, createListingController)
marketRouter.get("/categories", authenticateRequestRead, getCategoriesController)
marketRouter.get("/my-listings", authenticateRequest, getMyListingsController)
marketRouter.post("/conversation", authenticateRequest, createMarketConversationController)
marketRouter.get(
    "/:listingId/conversations",
    authenticateRequestRead,
    getMarketConversationByListingIdController
);
marketRouter.delete(
    "/:id",
    authenticateRequest,
    deleteListingController
);
// marketRouter.post("/:listingId/reserve", authenticateRequest, reserveListingController)
// marketRouter.get("/:listingId/reservation", authenticateRequest, getListingReservationController)
marketRouter.get("/:id", authenticateRequestRead, getListingController)


export {marketRouter}