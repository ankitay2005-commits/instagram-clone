"use client";
import React, { useState } from "react";
import {
  Heart,
  MessageCircle,
  Repeat,
  Send,
  Bookmark,
  Ellipsis,
} from "lucide-react";

interface PostProps {
  name: string;
  description: string;
  profileImage: string;
  postImage: string;
}
const Post = ({ name, description, profileImage, postImage }: PostProps) => {
  const [liked, setLiked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="w-full  bg-white  flex flex-col  justify-center   ">
      <div className="account flex flex-row items-center justify-between px-2 ">
        <div className="left">
          {" "}
          <div className="flex gap-2 py-2 pl-2 ">
            <img
              src={profileImage}
              className=" w-8 h-8 object-cover overflow-hidden rounded-full "
            />
            <div className="flex flex-col leading-none">
              <p>{name}</p>
              <p className="text-xs">{description}</p>
            </div>
          </div>
        </div>
        <div className="right">
          <Ellipsis />
        </div>
      </div>
      <div className="w-full relative  ">
        <img src={postImage} className="w-full  object-cover overflow-hidden" />
      </div>

      <div className="flex items-center  w-full justify-between p-2">
        <div className="flex  gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className="flex gap-1 active:scale-110"
          >
            <Heart className={liked ? "text-red-500 fill-red-500" : " "} />
            <p>27k</p>
          </button>

          <button className=" flex   gap-1">
            <MessageCircle />
            <p>24k</p>
          </button>
          <button className="flex  gap-1">
            <Repeat />
            <p>400</p>
          </button>
          <button className="flex  gap-1">
            <Send />
            <p>800</p>
          </button>
        </div>
        <div>
          <button className="flex ml-auto">
            <Bookmark />
          </button>
        </div>
      </div>

      <div className="caption px-2 pt-1 ">
        <p className={`text-sm ${!expanded ? "line-clamp-3" : ""}`}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo
          dolore velit quam autem atque nulla ratione, laboriosam error unde
          quis excepturi numquam, repudiandae voluptatem aspernatur, non
          recusandae earum? Ducimus voluptas quo hic reiciendis vel perferendis
          at sunt. Sequi voluptatum nobis error officia repellat esse commodi
          vitae repellendus labore ducimus quis culpa neque eaque modi id
          doloribus similique nostrum, aliquid deserunt impedit, facilis
          consequatur placeat dicta. Optio cum quae vitae natus earum totam
          neque nobis fugit consectetur repellat ipsam pariatur dignissimos
          eveniet, voluptatem corporis voluptatibus, aut accusantium quasi!
          Tenetur quam, impedit iusto aut asperiores in est odit dolorem
          reprehenderit praesentium culpa illo rem eos veniam eveniet
          perspiciatis voluptatum corrupti laboriosam quia maiores omnis fugit!
          Facilis et natus laboriosam nam beatae sequi eius corrupti molestiae
          nesciunt at sed facere similique ipsum necessitatibus perferendis,
          tenetur, praesentium aspernatur? Similique beatae nesciunt, distinctio
          praesentium sint nisi ab et fuga aut adipisci minima sapiente ipsum
          minus atque consequatur veritatis molestias tempora unde nostrum
          possimus dignissimos neque earum voluptatibus! Natus officia atque
          adipisci qui at esse, cumque quibusdam molestiae suscipit quo corrupti
          iure rem iusto, odit maxime ea ad. Perferendis natus corrupti ipsa
          assumenda numquam sint modi architecto! Ipsa voluptatibus facere
          dolorem debitis tempore deleniti modi suscipit!
        </p>
        {!expanded && (
          <span
            onClick={() => setExpanded(true)}
            className="text-sm text-gray-400 cursor-pointer hover:text-white"
          >
            ...more
          </span>
        )}
      </div>

      <div className="posted-time text-xs text-gray-500 px-2 py-1">
        2 hours ago
      </div>
    </div>
  );
};

export default Post;
