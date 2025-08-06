import { NextResponse ,NextRequest } from "next/server";
import { registerUser } from "@/lib/register";
export async function POST(request : NextRequest){
    try{
        const body = await request.json()
        const result = await registerUser(body)

        if(result.success){
            return NextResponse.json({
                message : result.message,
                user : result.user
            },{
                status:201
            })
        } else{
            return NextResponse.json({
                error : result.error
            },{
                status :400
            })
        }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    }catch(error){
        return NextResponse.json({
            error:'failed to process request'},
            {status:500}
        )
    }
}