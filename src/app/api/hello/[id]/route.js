// GET
export function GET(Request,{params}) {
  return Response.json({
    success: true,
    message: "get request"("read data"),
    userId:params.id
  });
}

// update 
export function PUT(Request,{params}) {
  return Response.json({
    success: true,
    message: " PUT request"("update data"),
    userId:params.id
  });
}

// delete -> delete data
export function DELETE(Request,{params}) {
  return Response.json({
    success: true,
    message: " DELETE request"("DELETE data"),
    userId:params.id
  });
}