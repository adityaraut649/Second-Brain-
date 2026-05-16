import { Request, Response } from "express";
import userContent from "../Model/contentModel";
import { AuthenticatedRequest } from "../Middleware/authMiddleware";
import { nanoid } from "nanoid";
import linkModel from "../Model/linkModel";
import ContentModel from "../Model/contentModel";
import UserModel from "../Model/userModel";
import express from "express";
import { link } from "fs/promises";

const app = express();

app.use(express.json());

export const newContent = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { link, contentType, title, tags } = req.body;
    const userid = req.userId;

    //checking whether user given all the field or not
    if (!link || !contentType || !title || !userid) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const contentCreated = new userContent({
      link: link,
      contentType: contentType,
      title: title,
      tags: tags || "",
      userId: userid,
    });

    await contentCreated.save();
    res.status(200).json({
      message: "Content saved Successfully",
    });
    return;
  } catch (err) {
    console.log("Err(catch): something went wrong", err);
    return;
  }
};

export const content = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userid = req.userId;
    console.log(req.userId);
    
    //checking userid present or not
    if (!userid) {
      res.status(400).json({ message: "Something wrong" });
      return;
    }

    const userData = await userContent.find({ userId: userid });
    console.log(userData);
    res.status(200).json({
      message: "User data fetched successfully",
      data: userData,
    });
    console.log(userData);
  } catch (err) {
    console.log("Err(catch): something went wrong", err);
    return;
  }
};

export const deleteContent = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userid = req.userId;
    const contentId = req.params.contentId;

    console.log("Content ID to delete:", contentId);

    //checking userid present or not
    if (!userid) {
      res.status(400).json({ message: "Something wrong" });
      return;
    }

    const content = await userContent.findOne({
      _id: contentId,
      userId: userid,
    });

    if (!content) {
      res.status(404).json({ message: "Content not found" });
      return;
    }

    await userContent.findByIdAndDelete(content);
    res.status(200).json({ message: "Content deleted successfully" });
    return;
  } catch (err) {
    console.log("Err(catch): something went wrong", err);
    return;
  }
};

export const shareBrain = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { share } = req.body;

    if (!req.userId) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    // If link is provided
    if ( share) {
      // Check existing link
      const existingLink = await linkModel.findOne({ userId: req.userId });

      if (existingLink) {
        res.json({
          hash: existingLink.hash,
        });
        return;
      }

      // Generate new hash
      const hash = nanoid(10);

      await linkModel.create({
        userId: req.userId,
        hash,
      });

      res.json({
        hash,
      });
    } else {
      // Remove share link
      await linkModel.deleteOne({
        userId: req.userId,
      });

      res.json({
        message: "Removed link",
      });
    }
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// Get Shared Brain
export const getSharedBrain = async (req: Request, res: Response) => {
  try {
    const hash = req.params.shareLink;

    // Find shared link
    const link = await linkModel.findOne({
      hash,
    });

    if (!link) {
      res.status(404).json({
        message: "Invalid share link",
      });
      return;
    }

    // Find content
    const content = await ContentModel.find({
      userId: link.userId,
    });

    // Find user
    const user = await UserModel.findById(link.userId);

    if (!user) {
      res.status(404).json({
        message: "User not found",
      });
      return;
    }

    res.json({
      username: user.username,
      content,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};
