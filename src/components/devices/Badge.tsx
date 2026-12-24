import Image from "next/image";
import { site } from "@/lib/site";

/** Omar's photo on a work badge, hanging from the top of its section. */
export function Badge() {
  return (
    <div className="swing mx-auto w-72 sm:w-80">
      <div aria-hidden className="mx-auto h-28 w-9 bg-[linear-gradient(90deg,#2b5057_0_22%,#86bdb6_22%_32%,#2b5057_32%_68%,#86bdb6_68%_78%,#2b5057_78%)] lg:h-48" />
      <div aria-hidden className="relative z-10 mx-auto -mb-4 h-10 w-14 rounded-md bg-linear-to-b from-[#eef2f1] to-[#8f9b99] shadow-md" />
      <div className="rounded-3xl bg-white p-4 pt-9 text-[#10262b] shadow-[0_2px_0_#b9c8c4,18px_34px_50px_rgb(4_12_14/0.4)]">
        <div aria-hidden className="mx-auto mb-3 h-2.5 w-16 rounded-full bg-(--ground) shadow-[inset_0_2px_3px_rgb(0_0_0/0.35)]" />
        <div className="relative aspect-square overflow-hidden">
          <Image
            src="/media/omar.jpeg"
            alt="Omar AbdElaty in a grey three-piece suit, white shirt and red tie, smiling."
            fill
            sizes="320px"
            className="origin-[52%_24%] scale-140 object-cover object-[50%_58%]"
          />
        </div>
        <div className="border-t-4 border-[#ff8159] px-2 pt-4 pb-3">
          <p className="title text-2xl">{site.name}</p>
          <p className="mt-1.5">{site.role}, Cairo</p>
        </div>
      </div>
    </div>
  );
}
