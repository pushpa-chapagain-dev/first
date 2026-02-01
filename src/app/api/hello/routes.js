// GET
export function GET() {
  return Response.json({
    success: true,
    message: "get request",
  });
}

// POST
export function POST() {
  return Response.json({
    success: true,
    message: "post request",
  });
}

// UPDATE
export function PUT() {
  return Response.json({
    success: true,
    message: "put request",
  });
}

// DELETE
export function DELETE() {
  return Response.json({
    success: true,
    message: "delete request",
  });
}