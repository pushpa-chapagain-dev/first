const { default: dbConnect } = require("@/app/lib/mongoosedb");
const { default: user } = require("@/app/modules/user");

export async function GET() {
  await dbConnect();
  const users = await user.find({});
  return Response.json({ users });
}


// delete user id
export async function DELETE(Request,{params}) {
  await dbConnect();
  const deleteuser=await user.deleteOne({_id: params.id})
  return Response.json({ deleteuser });
}


// inset user
export async function POST(Request,{params}) {
    const {name,email}=await Request.json();
    await dbConnect();
  const newuser =new user({ name,email});
  await newuser.save();
  return Response.json({ newuser});
}


// update 
export async function POST(Request,{params}) {
    const {name,email}=await Request.json();
    await dbConnect();
  const updateuser =await user.findByidAndUpdate( 
  params.id,
  {name, email},
  { new: true}
  )
  return Response.json({ newuser});
}