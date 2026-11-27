export async function loader() {
  return Response.json({
    status: "healthy",
    server: "cloudflare-workers",
    environment: "demonstration-poc",
    timestamp: new Date().toISOString(),
    version: "0.1.0-poc",
    brand: "Jawed Jewellers",
    project: "CaratCraft",
  });
}
