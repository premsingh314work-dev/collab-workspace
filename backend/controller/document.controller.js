import Document from "../models/document.model.js";

// Create a new document
export const createDocument = async (req, res) => {
  try {
    const doc = new Document({
      title: req.body.title || "Untitled Document",
      content: "",
      owner: req.user._id,
    });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all documents owned by logged-in user
export const getMyDocuments = async (req, res) => {
  try {
    const docs = await Document.find({ owner: req.user._id })
      .select("title createdAt updatedAt")
      .sort({ updatedAt: -1 });
    res.status(200).json(docs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get a single document by ID
export const getDocumentById = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    const isOwner = doc.owner.toString() === req.user._id.toString();
    const isCollaborator = doc.collaborators.includes(req.user._id);
    if (!isOwner && !isCollaborator)
      return res.status(403).json({ message: "Access denied" });

    res.status(200).json(doc);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Save/update document content
export const updateDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    const isOwner = doc.owner.toString() === req.user._id.toString();
    if (!isOwner)
      return res.status(403).json({ message: "Only owner can update" });

    doc.title = req.body.title ?? doc.title;
    doc.content = req.body.content ?? doc.content;
    await doc.save();

    res.status(200).json(doc);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete a document
export const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    const isOwner = doc.owner.toString() === req.user._id.toString();
    if (!isOwner)
      return res.status(403).json({ message: "Only owner can delete" });

    await doc.deleteOne();
    res.status(200).json({ message: "Document deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
