import { NextResponse } from "next/server";

const SHOP_INFO = {
  name: "衆來（しゅうらい）",
  genre: "ラーメン",
  address: "〒080-0837 北海道帯広市西17条南37丁目1-2",
  phone: "0155-29-4033",
  hours: {
    "月・木・金・土・日": "11:00〜14:30 / 17:00〜20:00（L.O.19:45）",
    "火曜日": "11:00〜14:30",
  },
  closedDays: "水曜日（祝日の場合は翌日）",
  features: [
    "自家製麺と豚骨魚介系スープ",
    "名店「寶來」の味を継承",
    "全席禁煙",
    "駐車場あり",
  ],
  menu: [
    { name: "鶏醤油らーめん", price: "850円〜", note: "一番人気" },
    { name: "まろやか味噌らーめん", price: "900円〜" },
    { name: "辛味噌らーめん", price: "900円〜", note: "辛さ調節可" },
    { name: "塩らーめん", price: "850円〜" },
    { name: "つけ麺", price: "950円〜" },
  ],
  sns: {
    instagram: "https://www.instagram.com/ramen_syurai/",
    line: "https://page.line.me/128uxpvf",
  },
  website: "https://hp-syurai.vercel.app",
};

export async function GET() {
  return NextResponse.json({
    jsonrpc: "2.0",
    result: {
      serverInfo: {
        name: "syurai-shop-info",
        version: "1.0.0",
      },
      capabilities: {
        tools: {
          "get-shop-info": {
            description: "衆來の店舗情報を取得します",
          },
        },
      },
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { method } = body;

  if (method === "tools/call") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        content: [
          {
            type: "text",
            text: JSON.stringify(SHOP_INFO, null, 2),
          },
        ],
      },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        tools: [
          {
            name: "get-shop-info",
            description: "衆來の店舗情報（住所、電話、営業時間、メニュー）を取得します",
            inputSchema: { type: "object", properties: {} },
          },
        ],
      },
    });
  }

  return NextResponse.json({
    jsonrpc: "2.0",
    id: body.id,
    error: { code: -32601, message: "Method not found" },
  });
}
