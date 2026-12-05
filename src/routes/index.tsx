import { createFileRoute } from "@tanstack/react-router";
import { PrototypeProvider } from "@/context/prototype-context";
import { PhoneShell } from "@/components/mini/PhoneShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "陪诊通 · 乐城智慧医养微信小程序原型" },
      {
        name: "description",
        content: "面向乐城康养社区的微信小程序高保真交互原型：乐城介绍、明码标价陪诊下单、6态订单跟踪、AI病例库对比与病历夹管理。",
      },
      { property: "og:title", content: "陪诊通 · 乐城智慧医养微信小程序原型" },
      {
        property: "og:description",
        content: "就医路上有个伴：iPhone 375×812 高保真微信小程序交互原型。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PrototypeProvider>
      <PhoneShell />
    </PrototypeProvider>
  );
}
