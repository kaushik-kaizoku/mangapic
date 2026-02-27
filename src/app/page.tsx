import { caller } from "@/trpc/server";

const Page = async () => {
  console.log("server component");
  const data = await caller.createAI({text: "world"});

  return (
    <div>
        <div>{JSON.stringify(data)}</div>
    </div>
  );
};

export default Page;
