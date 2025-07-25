import { eventModel } from "@/models/event-models";
import { userModel } from "@/models/user-model";
import mongoose from "mongoose";
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/utils/data-util";

async function getAllEvents() {
    const allEvents = await eventModel.find().lean();
    const cleanEvents = JSON.parse(JSON.stringify(allEvents));
    return replaceMongoIdInArray(cleanEvents);
}

async function getEventById(eventId) {
    try {
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            throw new Error("Invalid event ID");
        }
        
        const event = await eventModel.findById(eventId).lean();
        if (!event) {
            throw new Error("Event not found");
        }
        
        return replaceMongoIdInObject(event);
    } catch (error) {
        console.error("Failed to fetch event:", error);
        throw error;
    }
}

async function createUser(user) {
    try {
        // Basic validation
        if (!user.email || !user.password) {
            throw new Error("Email and password are required");
        }
        
        // Check if user already exists
        const existingUser = await userModel.findOne({ email: user.email });
        if (existingUser) {
            throw new Error("User already exists");
        }
        
        return await userModel.create(user);
    } catch (error) {
        console.error("Failed to create user:", error);
        throw error;
    }
}

async function findUserByCredentials(credentials) {
    try {
        if (!credentials.email || !credentials.password) {
            throw new Error("Email and password are required");
        }
        
        const user = await userModel.findOne(credentials).lean();
        if (user) {
            return replaceMongoIdInObject(user);
        }
        return null;
    } catch (error) {
        console.error("Failed to find user:", error);
        throw error;
    }
}

// Improved interested toggler with better error handling and validation
async function toggleInterested(eventId, authId) {
    try {
        // Validate inputs
        if (!eventId || !authId) {
            throw new Error("Event ID and User ID are required");
        }
        
        if (!mongoose.Types.ObjectId.isValid(eventId) || !mongoose.Types.ObjectId.isValid(authId)) {
            throw new Error("Invalid ID format");
        }

        const event = await eventModel.findById(eventId);
        if (!event) {
            throw new Error("Event not found");
        }

        // Check if user is already interested
        const userObjectId = new mongoose.Types.ObjectId(authId);
        const isInterested = event.interested_ids.some(id => id.equals(userObjectId));

        if (isInterested) {
            // Remove user from interested list
            event.interested_ids = event.interested_ids.filter(id => !id.equals(userObjectId));
        } else {
            // Add user to interested list
            event.interested_ids.push(userObjectId);
        }

        await event.save();
        return { success: true, isInterested: !isInterested };
        
    } catch (error) {
        console.error("Failed to toggle interest:", error);
        throw error;
    }
}

export { 
    createUser, 
    findUserByCredentials, 
    getAllEvents, 
    getEventById, 
    toggleInterested 
};