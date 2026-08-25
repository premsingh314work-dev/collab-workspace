import express from "express";
import { protect } from "../libs/jwt.js";
import {
  createDocument,
  getMyDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} from "../controller/document.controller.js";

const Docrouter = express.Router();

// All routes are protected — user must be logged in
Docrouter.use(protect);

Docrouter.post("/", createDocument);
Docrouter.get("/", getMyDocuments);
Docrouter.get("/:id", getDocumentById);
Docrouter.put("/:id", updateDocument);
Docrouter.delete("/:id", deleteDocument);

export default Docrouter;
