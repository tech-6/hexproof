export default defineEventHandler(async (event) => {
  // Access data from the client if needed (e.g., readBody(event))
  const clientData = await readBody(event);

  // Perform server-side logic here
  console.log('Server function executed!', clientData);

  // Return data to the client
  return { message: 'Server function completed successfully!', receivedData: clientData };
});
