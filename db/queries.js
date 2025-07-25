import { eventModel } from "@/models/event-models";
import { userModel } from "@/models/user-model";
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/utils/data-util";
import mongoose from "mongoose";

// get all events
async function getAllEvents(search) {
    let allEvents = [];

    if (search) {
        const searchRegex = new RegExp(search, "i");
        allEvents = await eventModel.find({
            $or: [
                { name: searchRegex },
                { details: searchRegex },
                { location: searchRegex }
            ]
        }).lean();
    } else {
        allEvents = await eventModel.find().lean();
    }

    const cleanEvents = JSON.parse(JSON.stringify(allEvents));
    return replaceMongoIdInArray(cleanEvents);
}

// get event by id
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

// register user handling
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
        
        await userModel.create(user);
    } catch (error) {
        console.error("Failed to create user:", error);
        throw error;
    }
}

// login handling
async function findUserByCredentials(credentials) {
    try {
        if (!credentials.email || !credentials.password) {
            throw new Error("Email and password are required");
        }

        // Check if user exists
        const existingUser = await userModel.findOne({ email: credentials.email });
        if (!existingUser) {
            throw new Error("User not found.");
        }

        const user = await userModel.findOne(credentials).lean();
        if (user) {
            return replaceMongoIdInObject(user);
        }

        return null;
    } catch (error) {
        console.error("Failed to find user:", error.message);
        throw error;
    }
}

// interested toggler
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

// Going event toggler
async function onGoing(eventId, authId) {
    const event = await eventModel.findById(eventId);

    const alreadyGoing = event.going_ids.some(
        (id) => id.toString() === authId.toString()
    );

    if (!alreadyGoing) {
        event.going_ids.push(new mongoose.Types.ObjectId(authId));
        await event.save();
    } else {
        console.log("Already going");
        redirect(`/details/${eventId}`);
    }
}

export {
    createUser,
    findUserByCredentials,
    getAllEvents,
    getEventById,
    toggleInterested,
    onGoing
};