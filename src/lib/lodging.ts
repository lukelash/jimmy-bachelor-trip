// Fill these in once the Airbnb is booked. This site is public, so give the area, not the street address.
export const lodging: {
  name: string;
  area: string;
  link?: string;
  wishlist: string[];
} = {
  name: "Airbnb TBD",
  area: "Somewhere around Milwaukee",
  link: undefined, // the Airbnb listing URL
  wishlist: ["Hot tub", "Grill", "Plenty of room for drinking"],
};

// Places the group is considering. Photos load from Airbnb's servers and belong to the host.
export const options: { name: string; area: string; summary: string; link: string; photos: string[] }[] = [
  {
    name: "The Little Gray House",
    area: "Wauwatosa",
    summary: "Sleeps 9 · 3 bedrooms · 7 beds · Year-round hot tub",
    link: "https://www.airbnb.com/rooms/46985444",
    photos: [
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/f2f1f96f-02c0-4dff-9cd4-4329f9cdc39e.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/48f2c20d-00fd-45a4-b083-2ebcec19007f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/3f9b5433-82ff-406b-98f8-e4f4308e27d2.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/9236673d-4b91-445c-b5c9-ae59d6d5f9a1.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/5c37e633-8923-40df-8786-57990b14c6b1.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/8cbaa7e8-df98-44e6-b23a-c83a760c0928.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/209a9553-9070-455a-a686-f116972cedd3.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/25017113-ef6e-4822-a9bb-3df733cbd91d.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/0fef86dc-383c-4340-bd61-a21409a3c1fc.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/0696751a-7b15-4bfa-b6cc-6d448afd7478.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/c90a3756-b6bb-4275-90ce-7130a3fbd62d.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/9b92eb75-694e-4988-b815-9859f48ed2cf.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/c01ecf1d-95ff-41f6-a821-be4c8e29eb2e.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/5efbcf2c-f2c5-400d-9db0-7f7416e3aa6c.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/1a6ff32b-a199-4e06-af90-83402bd1ac25.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/58ad9167-b6d8-4aba-8a44-2dc346b55075.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/d52af262-2b75-4464-9941-e7f0ade8f5f5.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/9b7c27b2-1720-4dbc-bc1f-bd53bc6fd2ba.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/ea05650d-c34a-40dc-938a-d8855371f557.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/041a77bc-56c4-4bc0-9f1b-2532d9b5a599.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/695e3d3a-b704-4498-88bf-bdeb9fa52f64.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/0f385dfc-e6a4-45a9-b622-250b1908d16c.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/5da71c6f-05e4-4cf8-81a2-a066194d3a1f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/e2e1cb4e-f39a-4cc0-bf04-f0270cf153b7.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/9aa95659-1985-4ece-bb1d-fe3e51ccbfe3.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/3eb31bd5-14bc-4c43-9de6-5693fcb8a819.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/46f8798f-a599-4ee4-bffd-0f8917a3525a.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/c973593b-d783-4f7b-8042-01d77a405ebe.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/bdd7694d-38ef-492b-b7ef-20c0dacf92c9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/92c9f84d-8a57-4925-bd43-5ea0656181f4.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/cdb2fbda-19f2-488a-add0-b78d12260977.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/a120658a-7b56-400e-a134-2272bdad0b17.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/5a84c293-cb44-45fb-9f5c-b991b286c316.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/dc2d87d1-9f35-40ea-b365-e89921cf253f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/5e7ea29b-30f1-4068-86e7-31005e273033.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/d8079fbc-3522-405b-9a3e-d8cef0e49ca2.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/29c3893a-83dc-4488-b4db-552ea4982234.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/9f8a58b8-8cca-44a4-b9ae-34f18aabdbc2.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/10c344f9-4ea7-4d0e-8fa0-32573fa45db4.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/1291a4b4-4f89-4bdd-827f-0d72aaad991f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/06ad90a2-98f2-4677-b03d-511be801635f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/e0cc36e3-864f-4b93-8f56-89858f9cc93d.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/1a9c53bf-c9af-4055-a0b5-3c408be5f8c7.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/2f875c8c-21bc-4bfe-a108-e051ea6867e9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/7151e8d4-80e6-4dbc-9327-49e2512a8ae9.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/e19f1eeb-1200-4d01-b1cf-b3e6490b5fb2.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/1552dd1b-baf7-4ed8-8718-17d300576f97.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/7d6f2a02-b2eb-461b-8eac-dac60729b47f.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/add3843b-fdc1-494b-8940-1a1f3ebe3921.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/266cb3d5-719d-4e31-aa54-345d5a61eb8a.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/c5a75020-27f0-44d7-8641-8d37d8d594f5.jpeg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-46985444/original/bea6fa7c-260c-4a61-bf7b-b61858b70225.jpeg",
    ],
  },
];
