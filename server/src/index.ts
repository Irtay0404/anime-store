import { connectDB } from "./db";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./graphql/typeDefs";
import { resolvers } from "./graphql/resolvers";
import { verifyToken } from "./auth/verifyToken";

async function start() {
  await connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => {
      const auth = req.headers.authorization || "";
      const token = auth.replace("Bearer ", "");
      const payload = verifyToken(token);

      return {
        currentUserId: payload?.userId || null,
      };
    },
  });

  console.log(`🚀 Server ready at ${url}`);
}

start();
