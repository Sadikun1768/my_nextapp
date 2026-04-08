import { NextResponse } from "next/server";
import { getPhotoById } from "@/lib/image-data";


export async function GET(request, context ) {
    const params = await context.params;
    const photoId = params?.id;

    const data = await getPhotoById(photoId);

     return NextResponse.json(JSON.parse(JSON.stringify(data)));
}
