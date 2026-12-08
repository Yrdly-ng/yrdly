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
  {
    slug: "how-to-take-phone-photos-that-help-your-listing-sell",
    title: "How to Take Phone Photos That Help Your Listing Sell",
    excerpt:
      "You do not need a studio or a new phone. Simple lighting, background and angle habits that make second-hand items and handmade products look trustworthy.",
    category: "Selling Guides",
    readTime: "5 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/market.jpg",
    content: {
      intro:
        "Buyers decide whether to message you within a few seconds of looking at your photos. Dark, blurry or cluttered pictures make people assume the item is in poor condition, or that the seller is not serious. The good news is that a modest phone and a few habits are enough to take photos that earn trust.",
      sections: [
        {
          heading: "Use daylight, not the flash",
          body: [
            "Natural light near a window or outdoors in the shade shows the real colour and condition of an item. The built-in flash flattens details, causes glare on screens and glossy surfaces, and often turns colours yellow or white.",
            "If you must shoot indoors, switch on every light in the room and move the item next to a window. Avoid direct midday sun, which creates harsh shadows and bright patches.",
          ],
          keyTakeaway: "Good light does more for a photo than an expensive camera.",
        },
        {
          heading: "Clear the background",
          body: [
            "Place the item on a plain surface such as a clean table, a bedsheet or the floor against a plain wall. Move unrelated objects out of the frame so the buyer looks at the product and not at your living room.",
            "For small items like jewellery, make-up or phones, a sheet of plain paper or fabric underneath is enough.",
          ],
        },
        {
          heading: "Take a set, not a single picture",
          body: [
            "Photograph the front, back, sides and top. Add close-ups of labels, serial numbers, ports and buttons, and of any scratches, stains or wear. For electronics, include a photo of the screen switched on.",
            "Showing flaws openly may feel strange, but it lowers the number of questions you have to answer and prevents arguments after the sale. A buyer who has seen the scratch cannot later say you hid it.",
          ],
        },
        {
          heading: "Keep the lens clean and the phone steady",
          body: [
            "Wipe the camera lens with a soft cloth before shooting, since fingerprints cause a hazy look. Hold the phone with both hands, tap the screen to focus on the item and take the picture at the same height as the item rather than from far above.",
            "Show scale where it matters. Placing a common object such as a pen next to a small item, or taking one photo of furniture inside the room, helps a buyer judge the size.",
          ],
        },
        {
          heading: "Do not edit away the truth",
          body: [
            "Light cropping and a small brightness adjustment are fine. Heavy filters that change colours, or edits that hide damage, lead to disappointed buyers, returned items and disputes. Your photos should look like the item that will actually arrive.",
          ],
        },
      ],
      conclusion:
        "Good listing photos are honest, bright and complete. Spend five extra minutes on light, background and angles and you will usually get more enquiries from serious buyers and fewer awkward questions after the sale.",
    },
  },
  {
    slug: "how-to-price-a-second-hand-item-in-nigeria",
    title: "How to Price a Second-Hand Item in Nigeria",
    excerpt:
      "Price too high and nobody replies; price too low and you lose money. A simple method for finding a fair asking price for used goods.",
    category: "Selling Guides",
    readTime: "5 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/market-2.jpg",
    content: {
      intro:
        "Pricing is the part of selling that people find hardest. Everyone has an opinion about what their item is worth, but the buyer's opinion is the one that counts. A fair price is one that matches what similar items actually sell for, adjusted for condition, age and how quickly you need to sell.",
      sections: [
        {
          heading: "Look at what similar items are asking",
          body: [
            "Search for the same model or a close match in your city and note the prices in several listings. Compare like with like: the same size, storage, year or brand, and a similar condition.",
            "Remember that asking prices are not selling prices. Items that have been listed for weeks are often overpriced. Pay more attention to listings that have disappeared quickly.",
          ],
          keyTakeaway: "Compare what similar items are really selling for, not only what sellers hope to get.",
        },
        {
          heading: "Adjust for condition and completeness",
          body: [
            "Be honest about the condition. An item in excellent shape with its original box, charger and receipt is worth more than the same item with scratches and no accessories. A missing part, a cracked corner or a weak battery should lower your price, and you should say so in your listing.",
            "Age matters, particularly for electronics, where newer models quickly push older ones down in value.",
          ],
        },
        {
          heading: "Leave room to negotiate, but not too much",
          body: [
            "Most buyers in Nigeria expect to negotiate. Set your asking price a little above the lowest amount you will accept, so that a small discount still leaves you comfortable. A very inflated price discourages people from even starting a conversation.",
            "Decide your lowest acceptable price before you meet or chat with anyone, and stick to it. This stops you from agreeing to a bad deal under pressure.",
          ],
        },
        {
          heading: "Consider how fast you need to sell",
          body: [
            "If you can wait, start slightly higher and reduce the price after a week or two if there is little interest. If you need cash quickly, price at the lower end of the range and say that you can complete the sale today.",
          ],
        },
        {
          heading: "Be careful with delivery and extra costs",
          body: [
            "Say clearly whether the price includes delivery. If a buyer is paying through a platform that charges a fee, check who pays it so there are no surprises when the money arrives.",
          ],
        },
      ],
      conclusion:
        "Research a few comparable listings, adjust honestly for condition, leave a small negotiating margin and know your lowest price. That approach usually sells items faster than guessing, and it protects you from both overpricing and underselling.",
    },
  },
  {
    slug: "where-to-meet-buyers-and-sellers-safely",
    title: "Where to Meet Buyers and Sellers Safely",
    excerpt:
      "Choosing the right place, time and company for a local handover can prevent most problems. A practical safety checklist for in-person deals.",
    category: "Safety",
    readTime: "5 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/trust.jpg",
    content: {
      intro:
        "Many local sales end with a handover in person. That is usually perfectly safe, but a few simple precautions make it safer still. The place you pick, the time of day and who knows where you are all make a difference.",
      sections: [
        {
          heading: "Choose a public, busy place",
          body: [
            "Meet in a place with plenty of people and good lighting, such as a shopping mall, a bank lobby, a busy fuel station, a hotel reception or a well-known restaurant. Avoid isolated streets, empty buildings and private homes when you are meeting someone for the first time.",
            "Suggest the place yourself. A buyer or seller who insists on an unusual location, or keeps changing the plan at the last minute, is giving you useful information.",
          ],
          keyTakeaway: "Public, well-lit and familiar beats private and convenient.",
        },
        {
          heading: "Pick the time carefully",
          body: [
            "Arrange handovers during the day whenever possible. If an evening meeting cannot be avoided, choose a place that is open and busy at that hour. Allow enough time so that nobody feels rushed into a decision.",
          ],
        },
        {
          heading: "Tell someone and bring someone",
          body: [
            "Let a friend or family member know where you are going, who you are meeting and when you expect to be back. If possible, take someone with you, particularly for valuable items such as phones, laptops or generators.",
            "Keep your phone charged and your location accessible to the person you told.",
          ],
        },
        {
          heading: "Check the item and the payment before you part with anything",
          body: [
            "Buyers should test the item on the spot: switch it on, try the buttons, and check serial numbers and accessories. Sellers should confirm that the payment has genuinely reached their account before handing over the item, and should never accept a screenshot as proof.",
            "Where the platform offers payment protection, use it, so the money is held securely until the buyer confirms receipt.",
          ],
        },
        {
          heading: "Trust your instincts and be ready to walk away",
          body: [
            "If the meeting feels wrong, whether because the other person behaves strangely, pushes you to hurry or changes the agreed terms, it is fine to cancel. No deal is worth putting yourself at risk. Report anything suspicious to the platform and, where appropriate, to the police.",
          ],
        },
      ],
      conclusion:
        "Safe handovers come from preparation: a busy place, daylight, a companion, and payment confirmed before the item changes hands. Follow those habits every time and most local deals will go smoothly.",
    },
  },
  {
    slug: "moving-to-a-new-neighbourhood-in-nigeria-how-to-settle-in",
    title: "Moving to a New Neighbourhood in Nigeria: How to Settle In",
    excerpt:
      "New city, new estate, new school or a new job location. How to find reliable services, meet neighbours and feel at home faster.",
    category: "Community",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/hero-community.jpg",
    content: {
      intro:
        "Whether you are relocating for work, starting at a university or simply moving across town, the first few weeks in a new area can feel unfamiliar. You do not know which market is cheapest, who repairs a generator reliably, or which road floods when it rains. Neighbours are usually the quickest source of that knowledge, and there are easy ways to start.",
      sections: [
        {
          heading: "Sort out the essentials first",
          body: [
            "Note the nearest hospital or clinic, pharmacy, police station and fuel station. Find out how electricity and water work in your area, who your landlord or estate manager is, and how to reach them in an emergency.",
            "Save these numbers in your phone and share the address and basic details with a trusted contact.",
          ],
        },
        {
          heading: "Meet neighbours in small, low-pressure ways",
          body: [
            "A simple greeting when you see people, or a short introduction when you move in, goes a long way. Ask for recommendations, such as where to buy fresh food, who does laundry, or which barber is good. People enjoy being asked for advice, and it quickly turns into familiarity.",
            "Many estates and streets have resident groups or associations. Ask about dues, meetings and rules so you understand what is expected of you.",
          ],
          keyTakeaway: "Asking for advice is the easiest way to start a friendly relationship.",
        },
        {
          heading: "Find reliable local services",
          body: [
            "Instead of choosing a stranger from the first search result, ask neighbours who they use for plumbing, electrical work, cleaning, repairs and deliveries. Recommendations from people who live nearby are more reliable than anonymous adverts.",
            "Whenever possible, agree the price and the scope of work in writing before the job starts, and pay in stages for bigger jobs.",
          ],
        },
        {
          heading: "Learn the rhythm of the area",
          body: [
            "Spend a few days observing traffic, noise, market days and the times when roads are busiest. Learn which routes are safe at night and which areas to avoid. This knowledge helps you plan your day and keeps you safe.",
          ],
        },
        {
          heading: "Join local activities",
          body: [
            "Community events, religious gatherings, sports, clean-up days and market fairs are all good places to meet people. If you are using Yrdly, you can find neighbours, events and local sellers near you in one place.",
          ],
        },
      ],
      conclusion:
        "Settling into a new area takes a little effort, but it pays off quickly. Cover the essentials, introduce yourself, ask for recommendations and take part in local life. Within a few weeks, the place that felt unfamiliar will start to feel like home.",
    },
  },
  {
    slug: "how-to-organise-a-community-event-on-a-small-budget",
    title: "How to Organise a Community Event on a Small Budget",
    excerpt:
      "From a street clean-up to a market day or a football tournament: a step-by-step plan for organising a local event that people actually attend.",
    category: "Events",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/community-banner.jpg",
    content: {
      intro:
        "Community events bring neighbours together, support local businesses and give young people something to be part of. They do not need to be expensive. What matters most is a clear purpose, a realistic plan and enough people to share the work.",
      sections: [
        {
          heading: "Start with a clear purpose and a simple format",
          body: [
            "Decide what the event is for: a clean-up, a market day, a talent show, a football match, a free health check or a festive gathering. A simple idea executed well is better than an ambitious one that falls apart.",
            "Write down the date, time, location, expected number of people and what a successful event looks like.",
          ],
        },
        {
          heading: "Get permission and sort out the location",
          body: [
            "Check whether you need approval from the estate association, a community leader, a school, a religious body or the local government. Confirm that the venue is available, safe and large enough, and that you know the rules about noise, parking and closing time.",
            "Have a backup plan for rain or a last-minute change of venue.",
          ],
          keyTakeaway: "Permission, location and a backup plan are the three things that most often decide whether an event goes ahead.",
        },
        {
          heading: "Build a small team and divide the work",
          body: [
            "Recruit a few reliable volunteers and give each person one clear responsibility, such as setup, registration, security, refreshments or cleaning up afterwards. Agree who makes decisions and who handles money.",
            "Meet or message the team a few days before so everyone knows what to do on the day.",
          ],
        },
        {
          heading: "Keep the budget under control",
          body: [
            "List every expected cost: venue, sound, chairs, printing, refreshments, transport and any permits. Ask local businesses for support in return for a mention at the event, and consider small contributions or ticket sales if appropriate.",
            "Keep a simple record of what comes in and goes out and share a short summary afterwards. Being open about money builds trust for your next event.",
          ],
        },
        {
          heading: "Spread the word",
          body: [
            "Tell people early and repeat the details: what, where, when and whether it is free. Use community groups, flyers at shops, word of mouth and local event listings. Share a reminder a day before.",
          ],
        },
        {
          heading: "Plan for safety and cleaning up",
          body: [
            "Think about crowd control, first aid, emergency exits and lost children. Provide bins and agree who will clear the space at the end, so the venue is left cleaner than you found it.",
          ],
        },
      ],
      conclusion:
        "A good community event comes from preparation, teamwork and honesty about money. Start small, learn from each event and keep improving. People remember being brought together, not how expensive the decorations were.",
    },
  },
  {
    slug: "how-small-shops-can-prepare-for-the-december-rush",
    title: "How Small Shops Can Prepare for the December Rush",
    excerpt:
      "Festive demand can be your best month of the year, or a stressful one. A checklist for stock, staffing, payments and customer service before the crowds arrive.",
    category: "For Businesses",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/market.jpg",
    content: {
      intro:
        "December is busy for many Nigerian businesses. People travel, host guests, buy gifts and celebrate. For a small shop or service provider, that demand can bring a large share of the year's income, but only if you are ready. Running out of stock, missing orders and slow replies cost sales just when customers are most willing to spend.",
      sections: [
        {
          heading: "Plan your stock from what sold last year",
          body: [
            "Look back at your own records or memory of previous festive seasons. Which items sold out first? Which ones stayed on the shelf? Order more of the first group early, before suppliers run short or raise prices, and avoid over-buying products that are slow movers.",
            "If you make products to order, decide in advance how many orders you can handle per day and set a last-order date for delivery before Christmas.",
          ],
          keyTakeaway: "Your own sales history is the best guide to what to stock.",
        },
        {
          heading: "Be realistic about your capacity",
          body: [
            "Taking on more orders than you can fulfil leads to late deliveries and unhappy customers. Be honest about turnaround times, and tell customers early about cut-off dates. It is better to say no to an order than to disappoint someone.",
            "If you need extra help, arrange it ahead of time, and make sure helpers know your prices, your policies and how to treat customers.",
          ],
        },
        {
          heading: "Make paying you easy and safe",
          body: [
            "Offer clear payment options and write down the account details customers should use. For online orders, a protected payment method that holds the money until the customer receives the goods reassures new buyers who do not know you yet.",
            "Keep a record of every order, payment and delivery so that you can quickly resolve any question.",
          ],
        },
        {
          heading: "Prepare for delivery problems",
          body: [
            "Roads and dispatch riders are busier at this time of year. Confirm addresses and phone numbers before sending an order, choose reliable riders, and give customers realistic delivery windows. A short message when an order is dispatched and when it is delivered avoids many complaints.",
          ],
        },
        {
          heading: "Keep answering messages",
          body: [
            "Customers often ask the same questions about prices, availability and delivery. Prepare short answers you can reuse, and try to reply quickly. A quick, polite reply is often what decides whether someone buys from you or from a competitor.",
          ],
        },
        {
          heading: "Look after your cash flow and your health",
          body: [
            "Set aside money for restocking in January, when sales are usually slower, and avoid spending all the festive income at once. Get enough rest as well, because a tired owner makes mistakes.",
          ],
        },
      ],
      conclusion:
        "A successful December comes from planning: stock based on real sales, honest promises about delivery, easy and safe payment, and quick communication. Prepare now and you will be ready when the rush begins.",
    },
  },
  {
    slug: "how-to-spot-a-fake-online-business-or-service-provider",
    title: "How to Spot a Fake Online Business or Service Provider",
    excerpt:
      "Stolen photos, pressure to pay upfront and accounts that appeared last week. The warning signs that help you avoid fake sellers and fake service providers.",
    category: "Safety",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/trust.jpg",
    content: {
      intro:
        "Anyone can open a page, post some photos and call themselves a business. Most small businesses online are real and hardworking, but a few exist only to collect deposits and disappear. You do not need technical skills to protect yourself. You only need to know which signs to look for and to take a few minutes before you pay.",
      sections: [
        {
          heading: "Check how long the business has existed and what it has done",
          body: [
            "A profile created last week with a long list of impressive work deserves a second look. Scroll back through the history. Real businesses usually have a trail of posts, customer comments and activity that builds up over months.",
            "Look for customers who tag the business or mention it in their own words. A few honest comments from people who clearly received something are worth more than hundreds of generic compliments.",
          ],
          keyTakeaway: "A real business leaves a trail over time. A brand-new account with perfect results needs extra care.",
        },
        {
          heading: "Test the photos",
          body: [
            "Stolen pictures are one of the most common signs. Save a photo and search for it with a reverse image search tool. If the same picture appears under a different business name or on a foreign shopping site, be suspicious.",
            "Look at whether the photos match each other. If the work looks like it was made in several different workshops, or the watermark of another business is partly visible, the pictures probably are not theirs.",
          ],
        },
        {
          heading: "Be wary of pressure and unusual payment requests",
          body: [
            "Scammers hurry you. They say only two items are left, or that the price ends today, or that someone else is about to pay. They also tend to ask you to pay in ways that cannot be reversed, such as to a personal account that differs from the business name, or through a gift card.",
            "Ask for the business name on the account before you send money, and pay through a protected method when one is available. A genuine seller will understand if you want the money held until you have received what you paid for.",
          ],
        },
        {
          heading: "Ask simple questions and see how they answer",
          body: [
            "Ask where the business is based, how long delivery will take, what happens if the item is faulty and whether you can see the item first. A real seller can answer these in plain words. Evasive answers, copied replies and a refusal to speak on a call are warning signs.",
            "If you can, visit the shop or workshop, or meet in a public place to check the item before paying.",
          ],
        },
        {
          heading: "If you suspect a scam",
          body: [
            "Stop communicating, keep screenshots of the conversation, the profile and any payment proof, and report the account on the platform where you found it. If you have already paid, contact your bank quickly with the details. The sooner you act, the better the chance of recovering your money.",
          ],
        },
      ],
      conclusion:
        "Take a few minutes to check the history, test the photos, watch for pressure and ask plain questions. Those few minutes cost nothing and prevent most online scams.",
    },
  },
  {
    slug: "what-to-do-when-a-sale-goes-wrong-resolving-disputes-fairly",
    title: "What to Do When a Sale Goes Wrong: Resolving Disputes Fairly",
    excerpt:
      "The item is not as described, the buyer says it never arrived, or the seller will not reply. A calm step-by-step approach to sorting out a disagreement.",
    category: "Buying Guides",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/market-2.jpg",
    content: {
      intro:
        "Most transactions go smoothly, but sometimes something goes wrong. An item arrives damaged, a delivery is late, or the buyer and seller remember the agreement differently. How you respond in the first few days often decides whether you resolve the problem quickly or end up in a long argument.",
      sections: [
        {
          heading: "Stay calm and gather the facts",
          body: [
            "Before sending an angry message, collect the evidence: the original listing, the conversation, the agreed price, proof of payment, delivery details and photos or videos of the problem. Note the dates. A clear timeline is the strongest thing you can bring to any discussion.",
          ],
        },
        {
          heading: "Contact the other person politely and specifically",
          body: [
            "Write a short message that says what you ordered, what happened and what you would like, such as a replacement, a repair or a refund. Attach your photos. Many problems are honest mistakes, and a polite, specific message gets a better response than an accusation.",
            "Give a reasonable time to reply, such as 24 to 48 hours, and say when you will take the matter further.",
          ],
          keyTakeaway: "State the problem, the evidence and the solution you want, in one calm message.",
        },
        {
          heading: "Keep communication on the platform or in writing",
          body: [
            "Written messages create a record. If you speak on the phone, send a follow-up message summarising what was agreed. This protects both sides if the memory of the conversation later differs.",
          ],
        },
        {
          heading: "Use the protections available to you",
          body: [
            "If you paid through a method that holds the money until you confirm receipt, do not confirm until you are satisfied, and raise the dispute within the time allowed. Read the rules for your platform so that you do not miss a deadline.",
            "If the platform offers a dispute process, submit your evidence clearly and respond quickly to any questions. A decision is easier when both sides provide complete information.",
          ],
        },
        {
          heading: "Know when to escalate",
          body: [
            "If the other person stops responding, refuses a fair solution or you believe you have been defrauded, report the account to the platform and, for serious cases or large amounts, to the police or consumer protection authorities. Keep copies of everything.",
          ],
        },
        {
          heading: "Prevent the next dispute",
          body: [
            "Agree the details in writing before payment: the condition, the price, the delivery cost and the timeline. Take photos when you hand over or receive an item. Most disputes come from unclear expectations, and clarity at the start prevents them.",
          ],
        },
      ],
      conclusion:
        "A calm, evidence-based approach resolves most disputes. Collect proof, state what you want, use the protections available and escalate only when you must. Clear agreements at the start help even more.",
    },
  },
  {
    slug: "student-guide-to-buying-and-selling-safely-around-campus",
    title: "A Student Guide to Buying and Selling Safely Around Campus",
    excerpt:
      "Textbooks, mattresses, laptops and room essentials. How students can save money, earn some, and stay safe when trading with other students.",
    category: "Community",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/hero-community.jpg",
    content: {
      intro:
        "Every semester, students need things that others are ready to let go of: textbooks, fans, mattresses, kettles, laptops and clothes. Buying and selling within the campus community can save money and keep useful items in use. It works best when students are careful about price, safety and honesty.",
      sections: [
        {
          heading: "Start with what is easy to sell",
          body: [
            "Items that are in constant demand sell fastest: current course textbooks and notes, small appliances, bedding, storage containers and clothes in good condition. Sell near the end of a semester, when graduating students are clearing out, and buy near the start, when new students arrive.",
          ],
        },
        {
          heading: "Price fairly",
          body: [
            "Check what similar items are going for around campus and price slightly below the new price for items in good condition. Mention anything that is damaged or missing. Fair, honest listings sell faster and avoid arguments in a community where everyone knows everyone.",
          ],
        },
        {
          heading: "Meet in safe, familiar places",
          body: [
            "Use busy places such as the student centre, a library entrance, a cafeteria or the main gate during the day. Avoid meeting alone in hostels or dark corners, particularly for expensive items. Take a friend along and tell someone where you are going.",
            "Test electronics before you pay. Switch on the laptop, check the battery, charger and ports, and make sure the device is not locked to someone else's account.",
          ],
          keyTakeaway: "Busy place, daylight, a friend, and test before you pay.",
        },
        {
          heading: "Be careful with payment",
          body: [
            "Never release an item because of a screenshot of a transfer. Wait until the money is in your account. As a buyer, avoid paying in full for something you have not seen, particularly from a stranger who is not on your campus. Use a protected payment method when one is available.",
          ],
        },
        {
          heading: "Avoid stolen or restricted items",
          body: [
            "Be cautious about very cheap phones and laptops, items without boxes or receipts, and sellers who cannot explain where an item came from. Buying stolen property can get you into trouble. Do not buy or sell items that are not allowed by your institution.",
          ],
        },
        {
          heading: "Support each other",
          body: [
            "Many students pass things on for free to juniors or give away items at the end of the year. Join your campus community groups, share useful tips and report scams so that others can avoid them.",
          ],
        },
      ],
      conclusion:
        "Trading around campus can be convenient and affordable for everyone. Price fairly, meet in safe places, test before paying and be honest about the condition. Those habits keep the student community trusting and useful.",
    },
  },
  {
    slug: "how-to-price-your-services-as-an-artisan-or-freelancer",
    title: "How to Price Your Services as an Artisan or Freelancer",
    excerpt:
      "Charging too little hurts you; charging too much loses jobs. A practical way for tailors, caterers, photographers, technicians and freelancers to set fair prices.",
    category: "For Businesses",
    readTime: "6 min read",
    publishedAt: "December 7, 2026",
    author: TEAM,
    coverImage: "/images/community-banner.jpg",
    content: {
      intro:
        "Many skilled people in Nigeria undercharge because they worry about losing customers. The result is a busy schedule and little profit. Good pricing is not about being the cheapest. It is about covering your costs, paying yourself fairly, and making sure customers understand the value they receive.",
      sections: [
        {
          heading: "Know your real costs",
          body: [
            "List everything a job costs you: materials, transport, data, electricity, tools that wear out, helpers and rent for your space. Many people forget to include their own time. Add up a typical month so that you know the minimum you must earn just to keep going.",
          ],
        },
        {
          heading: "Decide what your time is worth",
          body: [
            "Think about how many hours you can realistically work and how many of those are paid. A job that takes two hours of work may also take another hour of travel, messages and preparation. Price for the whole time, not only the visible work.",
          ],
          keyTakeaway: "Include materials, travel, preparation and your own time, not only the finished work.",
        },
        {
          heading: "Look at what others charge, then position yourself",
          body: [
            "Find out what similar providers in your area charge for comparable work. Do not copy the lowest price. If your quality, speed or reliability is better, you can charge more, and you can explain why. If you are newer, a slightly lower introductory rate with a clear end date can help you build a record.",
          ],
        },
        {
          heading: "Be clear about what the price includes",
          body: [
            "Write down what the customer gets: what work, how many revisions, what materials, what delivery time. Say what costs extra, such as rush jobs or changes after approval. Clear scope prevents arguments about cost later.",
            "For larger jobs, ask for a deposit before starting and agree stages of payment. This protects both sides.",
          ],
        },
        {
          heading: "Handle bargaining without undercutting yourself",
          body: [
            "Decide your lowest acceptable price in advance. Instead of simply cutting the price, offer a smaller scope, a longer timeline or a payment plan. Customers often accept a fair explanation more readily than a dramatic discount.",
          ],
        },
        {
          heading: "Review your prices regularly",
          body: [
            "Costs change, especially materials and transport. Review your prices every few months, and tell existing customers politely when you adjust them. Raising prices a little as your skills and reputation grow is normal.",
          ],
        },
      ],
      conclusion:
        "Fair pricing starts with knowing your costs and the value of your time, then looking at the market and being clear about what is included. It keeps your business healthy and builds trust with customers who understand what they are paying for.",
    },
  },
];
