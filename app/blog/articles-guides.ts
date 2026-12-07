import type { BlogArticle } from "./articles-data";

const TEAM = { name: "The YRDLY Team", role: "Editorial", avatar: "/images/yardly-logo.svg" };

export const GUIDE_ARTICLES: BlogArticle[] = [
  {
    slug: "how-to-sell-something-locally-in-nigeria-without-getting-scammed",
    title: "How to Sell Something Locally in Nigeria Without Getting Scammed",
    excerpt:
      "Fake transfer alerts, last-minute 'my driver will pick it up' stories and no-show buyers. A practical checklist for sellers who want to get paid and stay safe.",
    category: "Selling Guides",
    readTime: "7 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/market.jpg",
    content: {
      intro:
        "Selling a phone, a generator, a sofa or a bag of clothes to someone nearby is one of the quickest ways to turn things you no longer need into cash. It is also where a lot of sellers get caught out. Most local scams are not clever. They rely on a seller being in a hurry, being polite, or being too excited to see the money. This guide walks through the situations sellers run into most often, and what to do in each.",
      sections: [
        {
          heading: "Start with a listing that leaves little room for argument",
          body: [
            "Most disputes begin because the buyer expected something different from what arrived. Take clear photos in daylight from several angles, and include close-ups of any scratches, dents or stains. Write down the real condition, the age of the item and whether it comes with a charger, box or receipt.",
            "State the price and whether it is negotiable. If you are selling something with a serial number or IMEI, keep a photo of it. A listing that is honest about flaws is easier to defend if a buyer later claims you misled them.",
          ],
          keyTakeaway:
            "A detailed, honest listing is your first line of protection. It is much harder for someone to claim 'it was not as described' when the flaws are already in the photos.",
        },
        {
          heading: "Understand the fake transfer alert",
          body: [
            "The most common scam against Nigerian sellers is the fake credit alert. A buyer shows you a screenshot or an SMS that looks like a bank alert, or a transfer that says 'successful' on their app, and asks you to hand over the item. The money has not actually reached your account.",
            "Never release an item because of a screenshot, a receipt, a text message or a buyer's phone screen. The only proof of payment is a balance that has actually changed in your own banking app, and even then you should check that the credit is final and not pending. If a buyer is pushing you to hurry, that is a reason to slow down.",
            "Paying through escrow removes this problem. When payment is held by the payment provider and you can see that funds are secured, you know the money exists before you part with the item.",
          ],
          keyTakeaway:
            "A screenshot is not money. Confirm the credit in your own account, or sell through a method where payment is held for you before delivery.",
        },
        {
          heading: "Be careful with overpayment and 'my driver will collect'",
          body: [
            "Some scammers send more money than the price and ask you to refund the difference, or insist that a courier or driver will come for the item while they are 'abroad' or 'busy'. The original transfer later reverses or turns out to be fake, and you have lost both the item and the refund.",
            "Do not refund an overpayment before the original payment has fully settled. Be wary of buyers who will not meet, will not talk on a call, or keep changing the pickup arrangements. A genuine buyer is usually happy to confirm details and meet briefly.",
          ],
        },
        {
          heading: "Choose where and when you meet",
          body: [
            "Meet in a busy, well-lit public place such as a mall entrance, a petrol station forecourt or an estate gate with security. Avoid inviting strangers into your home when you can. If the item is too large to move, such as furniture, ask someone to be with you when the buyer comes and have the item ready near the entrance.",
            "Tell someone you trust where you are going and who you are meeting. Daytime handovers are safer than night. If anything about the situation feels wrong, you are allowed to cancel the sale.",
          ],
        },
        {
          heading: "Let the buyer inspect, then confirm the payment before you hand over",
          body: [
            "Allow the buyer to check the item for a few minutes. For electronics, power it on and show that it works. For phones, let them confirm the IMEI by dialling *#06# and comparing it with the box or your photo. This protects you as well, because a buyer who inspected the item in front of you has less ground to return it later.",
            "Only after the payment is confirmed in your own account should the item leave your hands. Do not hand it over first with the promise that the transfer is 'on the way'.",
          ],
        },
        {
          heading: "Keep the conversation and records in one place",
          body: [
            "Agree the price, condition and meeting point in writing, in the same place you will refer back to later. If you use Yrdly, keep the chat inside the app so the agreement and the delivery updates sit together. Avoid moving to a different platform at the buyer's request, especially if they send you links to log in or pay.",
            "Never share your bank PIN, OTP, card details or banking app password with a buyer. A buyer only needs your account number to send money, nothing more.",
          ],
        },
      ],
      conclusion:
        "Safe selling comes down to a handful of habits: describe the item honestly, never trust a screenshot, meet in public, confirm the money yourself and keep your records together. None of these steps are difficult, and together they remove most of the opportunities that scammers rely on.",
    },
  },
  {
    slug: "how-to-buy-second-hand-items-safely-in-nigeria",
    title: "How to Buy Second-Hand Items Safely in Nigeria: 10 Checks Before You Pay",
    excerpt:
      "Used phones, laptops, generators and furniture can save you a lot of money, but only if you know what to check. A step-by-step list for buyers.",
    category: "Buying Guides",
    readTime: "7 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/market-2.jpg",
    content: {
      intro:
        "Buying second-hand makes sense for many households. A used laptop, a fairly used fridge or a pre-loved sofa can cost a fraction of the new price. The risk is that you are buying something you cannot return easily, from someone you may never see again. These ten checks help you avoid the most common mistakes.",
      sections: [
        {
          heading: "Before you meet: check the seller and the listing",
          body: [
            "Read the whole listing and look at every photo. Be suspicious of pictures that look like they were copied from a shop website, of prices that are far below what the same item normally costs, and of sellers who refuse to send extra photos or a short video of the item working.",
            "Check how long the seller has been active, whether they have reviews or other listings, and whether they respond sensibly to questions. Ask something specific about the item. A real owner can usually answer easily, while a scammer often avoids the question.",
          ],
          keyTakeaway:
            "If the price looks too good to be true, treat it as a warning, not a bargain.",
        },
        {
          heading: "Agree how you will pay before you travel",
          body: [
            "Do not send a deposit to 'reserve' an item for someone you have not met. If you are paying by transfer, pay only when you have inspected the item and are happy to go ahead. If the sale is happening through an app that holds the payment in escrow, such as Yrdly's marketplace, use it. Your money is not released to the seller until you confirm that you received the item, and you can raise a dispute if there is a problem.",
            "Whatever the method, avoid paying in a way that cannot be traced or reversed if something goes wrong, and never pay a 'delivery fee' to a stranger who says the item will be sent to you afterwards.",
          ],
        },
        {
          heading: "Inspect phones and laptops properly",
          body: [
            "For a phone, check the screen for dead pixels and burn-in, test the cameras, speakers and microphone, and charge it for a while to see whether the battery holds. Dial *#06# to see the IMEI and confirm it matches the box or the settings. Make sure the phone is not locked to an account or carrier you cannot remove, and ask the seller to sign out of their accounts in front of you.",
            "For a laptop, check the keyboard, the trackpad, the ports and the battery. Look at the screen with a white and a black background to spot dead pixels, and run it for ten minutes to check that it does not overheat or shut down.",
          ],
        },
        {
          heading: "Inspect generators, appliances and furniture",
          body: [
            "Ask the seller to start a generator and run it with a load if possible. Listen for knocking sounds and look for oil or fuel leaks. For refrigerators and air conditioners, make sure they actually cool, and check that the compressor does not make loud or unusual noises.",
            "For furniture, sit on it, open drawers and doors, and look underneath for damage or signs of pests. Take measurements before you go, so you know that it will fit through your door and into your room.",
          ],
        },
        {
          heading: "Ask for proof of ownership where it matters",
          body: [
            "For higher-value items such as vehicles, ask to see the documents and make sure the name matches the seller's identity. For phones and laptops, a receipt or the original box is helpful, but not always available. If a seller cannot or will not give any detail about where the item came from, it may be stolen, and buying it can create problems for you later.",
          ],
        },
        {
          heading: "Meet safely and bring a second person",
          body: [
            "Meet in a public place during the day. Bring a friend or family member, particularly if you are carrying cash or a large sum. Tell someone where you are going. If the seller insists on an isolated place or a different location at the last minute, leave.",
          ],
        },
        {
          heading: "Confirm before you let go of the money",
          body: [
            "Once you are satisfied, confirm the details one last time: the item, the price, any accessories included, and whether the seller has agreed to any warranty or return. Only then should you pay or confirm receipt. If you are using escrow, do not tap 'confirm delivery' until you have actually inspected the item, because confirming releases the payment.",
          ],
          keyTakeaway:
            "Inspect first, pay or confirm second, and never the other way round.",
        },
      ],
      conclusion:
        "A little patience goes a long way when you buy second-hand. Check the listing, test the item, meet safely and choose a payment method that protects you. If anything feels wrong at any stage, you can walk away, and a good deal will still be there for you tomorrow.",
    },
  },
  {
    slug: "how-to-choose-and-vet-a-local-service-provider-nigeria",
    title: "How to Choose and Vet a Local Service Provider in Nigeria",
    excerpt:
      "From plumbers and electricians to salons and caterers, here is how to find a reliable professional near you and avoid the usual disappointments.",
    category: "Local Services",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/trust.jpg",
    content: {
      intro:
        "Most of us find tradespeople and service providers by word of mouth: a neighbour recommends an electrician, or someone's cousin knows a good tailor. That works, until the recommended person does not turn up, charges more than agreed or leaves the job half done. This guide gives you a simple way to check a provider before you hire them.",
      sections: [
        {
          heading: "Start with recommendations, then check them",
          body: [
            "Ask neighbours, friends and your estate community who they have used recently and what the job was. A recommendation for fixing a tap does not necessarily mean the same person is good at rewiring a building. Look for someone who has done a job like yours.",
            "Then look for evidence of their work: photos of past jobs, customers who can confirm the experience and reviews that describe specific results rather than just saying 'good service'.",
          ],
        },
        {
          heading: "Compare at least two or three quotes",
          body: [
            "Prices can vary widely for the same job. Ask for a written or messaged quote that lists the work, the materials, the labour and the time you should expect it to take. A provider who refuses to give any price before arriving may charge whatever they like on the day.",
            "Do not automatically choose the lowest price. A very low quote can mean low-quality materials, missing steps or extra charges added once the work has begun.",
          ],
          keyTakeaway:
            "A clear, itemised quote protects both sides. It is much easier to resolve a disagreement when the price and scope were written down in advance.",
        },
        {
          heading: "Agree the scope, the timing and the payment terms",
          body: [
            "Before work starts, agree what is included, what is not, when the provider will arrive and how long the job should take. For larger jobs, agree on staged payments tied to progress, rather than paying everything upfront.",
            "A small deposit for materials is common and reasonable. Paying the full amount before any work has been done is risky, especially with someone you have not used before.",
          ],
        },
        {
          heading: "Use booking and reviews to your advantage",
          body: [
            "Where a platform lets you book an appointment, the booking itself creates a record of the time, the service and the person you chose. On Yrdly, bookings with local businesses and service providers can be made in the app, and reviews can only be left after a completed booking, so they come from people who actually used the service.",
            "Read the reviews for patterns. One bad review can be unfair, but several people mentioning lateness, hidden charges or poor finish tells you something. Equally, pay attention to how the provider responds when a customer is unhappy.",
          ],
        },
        {
          heading: "Plan for cancellations and changes",
          body: [
            "Life gets in the way, and both customers and providers sometimes need to cancel. A good provider will tell you early and offer another time. As a customer, cancel as early as you can, and be honest about it. Repeated last-minute cancellations or no-shows damage trust on both sides.",
          ],
        },
        {
          heading: "Inspect the work before you finish paying",
          body: [
            "When the job is done, check it carefully before making the final payment. Test the sockets and switches, run the taps, look at the finish and ask the provider to fix any issues on the spot. If you are not satisfied, explain what is wrong calmly and give them a chance to put it right.",
          ],
        },
      ],
      conclusion:
        "Choosing a good service provider is mostly about doing a little checking at the start: ask for recommendations, compare quotes, agree the terms in writing and look at the reviews. A few minutes of preparation can save you from paying twice for the same job.",
    },
  },
  {
    slug: "how-small-businesses-can-get-found-by-customers-nearby",
    title: "How Small Businesses Can Get Found by Customers Nearby",
    excerpt:
      "A good product is not enough if nobody around you knows about it. Practical steps for shops, salons and service providers who want more local customers.",
    category: "For Businesses",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/community-banner.jpg",
    content: {
      intro:
        "Many small businesses in Nigeria do good work and still struggle to reach the customers who live a few streets away. People search for things like 'salon near me' or 'plumber in my area' and choose from whatever shows up. If your business is easy to find and easy to trust, you get that customer. If it is not, someone else does. Here are practical things you can do, none of which need a large budget.",
      sections: [
        {
          heading: "Make it obvious what you do and where you are",
          body: [
            "Your business name, what you offer, your area and your opening hours should be visible in a few seconds. Write your services in plain words that customers would actually use, such as 'braids and natural hair' or 'air conditioner repair and servicing'.",
            "Use the same name, phone number and address everywhere you appear online. When these details differ between platforms, customers become unsure and search engines trust you less.",
          ],
        },
        {
          heading: "Use real photos",
          body: [
            "Photos are the first thing most customers look at. Use clear pictures of your actual work, your shop front and your products, taken in good light. Avoid stock photos and images copied from other businesses, because customers can usually tell, and it hurts trust.",
            "Show before-and-after pictures where it makes sense, such as for cleaning, repairs, makeup or renovation, and update them regularly so your profile does not look abandoned.",
          ],
          keyTakeaway:
            "Real, recent photos of your own work do more to win a customer than any slogan.",
        },
        {
          heading: "List prices or at least a starting range",
          body: [
            "Customers are more likely to contact a business that gives them some idea of cost. You do not need to publish every price, but a starting range or a few example prices saves everyone time and brings you enquiries from people who are ready to buy.",
          ],
        },
        {
          heading: "Collect honest reviews",
          body: [
            "Ask satisfied customers to leave a review after the job is done, while the experience is fresh. Respond politely to every review, including critical ones, and fix problems where you can. A calm, professional reply to a complaint often earns more trust than a page of perfect ratings.",
            "Do not buy or invent reviews. Customers and platforms can spot them, and the damage to your reputation is much greater than the benefit.",
          ],
        },
        {
          heading: "Respond quickly and keep your promises",
          body: [
            "Many customers contact several businesses at once and go with whoever answers first. Reply to messages as quickly as you realistically can, and be honest about availability. If you offer bookings, keep the appointments you accept and tell customers early if something changes.",
          ],
        },
        {
          heading: "Be part of your local community",
          body: [
            "People trust businesses they see in their own neighbourhood. Join local community groups, take part in events, sponsor or attend estate gatherings, and share useful tips rather than only advertisements. On Yrdly, businesses can create a profile, list their services and show up to people in the same area, which makes it easier for neighbours to find you.",
          ],
        },
      ],
      conclusion:
        "Getting found locally is mostly about being clear, being visible and being trustworthy. Describe what you do, show real work, collect honest reviews and answer people quickly. Over time those habits build the reputation that brings customers back and sends their neighbours to you.",
    },
  },
];
