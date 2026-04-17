import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { gql } from "graphql-tag";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

const typeDefs = gql`
  enum TypeOfOccurrence {
    Preventiva
    Corretiva
    Planejada
  }

  enum Severity {
    Alta
    Media
    Baixa
  }

  enum Status {
    Em_aberto
    Em_andamento
    Concluido
  }

  type Incident {
    id: String!
    machineName: String!
    machineCode: String!
    motivo: String!
    description: String!
    typeOfOccurrence: TypeOfOccurrence!
    severity: Severity!
    status: Status!
    departamento: String!
    machineStopped: Boolean!
    createdAt: String!
    finishedAt: String
  }

  input CreateIncidentInput {
    machineName: String!
    machineCode: String!
    motivo: String!
    description: String!
    typeOfOccurrence: TypeOfOccurrence!
    severity: Severity!
    status: Status
    departamento: String!
    machineStopped: Boolean
  }

  type Query {
    incidents: [Incident!]!
    lastIncidents(limit: Int): [Incident!]!
  }

  type Mutation {
    createIncident(input: CreateIncidentInput!): Incident!
    deleteIncident(id: String!): Boolean!
  }
`;

const resolvers = {
  Query: {
    incidents: async () => {
      const data = await prisma.incident.findMany({ orderBy: { createdAt: "desc" } });
      return data.map(item => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
        finishedAt: item.finishedAt?.toISOString() || null,
      }));
    },

    lastIncidents: async (_: unknown, { limit = 5 }: { limit?: number }) => {
      const data = await prisma.incident.findMany({
        orderBy: { createdAt: "desc" },
        take: limit,
      });
      return data.map(item => ({
        ...item,
        createdAt: item.createdAt.toISOString(),
        finishedAt: item.finishedAt?.toISOString() || null,
      }));
    },
  },
  Mutation: {
    createIncident: async (_: unknown, { input }: { input: any }) => {
  const newItem = await prisma.incident.create({
    data: {
      ...input,
      status: input.status ?? "Em_aberto",
    },
  });

  return {
    ...newItem,
    createdAt: newItem.createdAt.toISOString(),
  };
},
    deleteIncident: async (_: unknown, { id }: { id: string }) => {
      try {
        await prisma.incident.delete({ where: { id } });
        return true;
      } catch {
        return false;
      }
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
const handler = startServerAndCreateNextHandler<NextRequest>(server);

export async function GET(request: NextRequest) {
  return handler(request);
}

export async function POST(request: NextRequest) {
  return handler(request);
}