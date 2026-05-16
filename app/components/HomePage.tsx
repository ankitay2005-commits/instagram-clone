import React from "react";
import Navbar from "./Navbar";
import Stories from "./Stories";
import Post from "./Post";
import BottomNavbar from "./BottomNavbar";

export const data = [
  {
    id: 1,
    name: "gavinca_",
    description: "Jeremiah",
    profileImage:
      "https://cdn.tvfanatic.com/uploads/2025/09/TSITP-Jeremiah-1024x578.jpg",
    postImage:
      "https://hollywoodlife.com/wp-content/uploads/2025/08/SITP_S3_Static4x5_Character_Jeremiah_1080x1350_f50c67-e1755202292817.jpeg?fit=1005%2C567&resize=1536%2C864",
  },
  {
    id: 2,
    name: "sadie sink_",
    description: "max",
    profileImage:
      "https://parade.com/.image/ODowMDAwMDAwMDAxNzc3NTE3/sadie-sink-at-the-2026-ee-bafta-film-awards-held-at-the-royal-festival-hall-on-february-22-2026-in-london-england-photo-by-james-mccauleyvariety-via-getty-images-stockpack-gettyimages.jpg?io=1&profile=w1536&ar=4-3",
    postImage:
      "https://hips.hearstapps.com/hmg-prod/images/sadie-sink-gettyimages-1670617941.jpg?crop=1.00xw:1.00xh;0,0&resize=1400:*",
  },
  {
    id: 3,
    name: "Chris Evans",
    description: "captain",
    profileImage:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg/960px-Chris_Evans_at_the_2025_Toronto_International_Film_Festival_%28cropped%29.jpg",
    postImage:
      "https://r1.ilikewallpaper.net/iphone-12-pro-max-wallpapers/download-110407/Captain-America-The-First-Avenger-Chris-Evans-Shie.jpg",
  },
  {
    id: 4,
    name: "natalia",
    description: "nancy",
    profileImage:
      "https://www.nme.com/wp-content/uploads/2020/08/ONE_TIME_USE_Natalia_Dyer_Portrait.jpg",
    postImage:
      "https://media.themoviedb.org/t/p/w600_and_h900_face/cQaa3XEiUTgJxp85VeFYFyblJIH.jpg",
  },
];

export default function Home() {
  return (
    <>
      <div className="min-h-screen pb-16">
        <Navbar />

        <Stories />

        <main className="w-full">
          <div className="flex flex-col gap-4">
            {data.map((x) => (
              <Post
                key={x.id}
                name={x.name}
                description={x.description}
                profileImage={x.profileImage}
                postImage={x.postImage}
              />
            ))}
          </div>
        </main>
      </div>

      <BottomNavbar />
    </>
  );
}
