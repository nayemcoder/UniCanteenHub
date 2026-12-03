"use server";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
    const neptuneCafeId : string = process.env.NEPTUNE_CAFE_ID || "";
    console.log("Loaded NEPTUNE_CAFE_ID:", neptuneCafeId);

    try {
        const allFoods = await prisma.canteenFood.findMany({
            where: { canteenId: neptuneCafeId },
        });

        return NextResponse.json(allFoods);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch foods" },
            { status: 500 }
        );
    }
}
