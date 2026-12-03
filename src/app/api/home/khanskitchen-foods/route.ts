"use server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
    const khansKitchenId : string = process.env.KHANS_KITCHEN_ID || "";
    console.log("Loaded KHANS_KITCHEN_ID:", khansKitchenId);

    try {
        const allFoods = await prisma.canteenFood.findMany({
            where: { canteenId: khansKitchenId },
        });

        return NextResponse.json(allFoods);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch foods" },
            { status: 500 }
        );
    }
}
