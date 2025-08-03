import React from "react";
import { client } from "@repo/database/client";

async function page() {
  const res = await client.user.findMany();
  return (
    <div>
      <div>{res.map((item) => item.name)}</div>;
      
      <div>{res.map((item) => item.email)}</div>;
    </div>
  );
}

export default page;
