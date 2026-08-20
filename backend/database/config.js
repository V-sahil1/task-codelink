import mongoose from "mongoose";
import dns from "node:dns";
import dotenv from "dotenv";

dotenv.config();

// Windows hands Node the IPv6 link-local DNS server fe80::1, which Node's
// resolver can't use (no zone index), so it falls back to 127.0.0.1 and every
// mongodb+srv lookup dies with "querySrv ECONNREFUSED". Use public resolvers
// when that fallback is all we've got.
if (dns.getServers().every((server) => server === "127.0.0.1" || server === "::1")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

export const  connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DataBase connected successfully");


    } catch (error) {

            console.error("MongoDB connection failed:", error.message);
    process.exit(1);
    }
}
