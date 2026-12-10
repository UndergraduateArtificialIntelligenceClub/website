// Interview with Brett Daley.
// Auto-collected by src/data/interviews/index.ts — the folder this file
// sits in ("latest" or "past") becomes its category on the Interviews page.

import type { InterviewContent } from "@/data/_types";

export default {
  slug: "brett-daley",
  name: "Brett Daley",
  title: "Research Scientist at Meta",
  teaser: "From RL fundamentals at the UofA to industry research at Meta — doing original work that changes your perspective.",
  bio: "Brett Daley is a research scientist at Meta. He transferred to the University of Alberta for the second half of his PhD to join its reinforcement-learning community, and has long focused on temporal-difference learning and credit assignment.",
  color: "blue",
  pdf: "/documents/interviews/career-highlights-series/Brett-Daley.pdf",
  fullContent: `
### Rosanna: Brett, you were advised by Marlos and Martha during your graduate studies at the UofA — maybe you could share what your experience was like as a PhD student here at the UofA?

> Brett Daley: Yeah, so I had a bit of a unique situation. I actually started my PhD in the US and transferred to the UofA because the RL research is just so awesome. So, I’m a huge fan, obviously — I had a great experience overall. I was only there for about 3 years as a result of that business, kind of like the 2nd half of my PhD. But, yes, just in terms of the advisorship I got from Marlos and also Martha was amazing. You know, access to people, like, Rich Sutton, and other amazing loyal researchers. And then the student body, too, was a big differentiator.
>
> So, previously I was working on temporal-difference learning for a long time. It’s always been kind of my main interest in RL. And, there aren’t a lot of people that do that at a very fundamental level outside of the UofA. A lot of times previously, I’d be trying to prove some theorems or run experiments which was really tough to do by myself. So that was a key decision in moving to the UofA and it worked out really well for me.

### Rosanna: How did you first get into RL?

> Brett Daley: It was in my undergrad, actually. So, way back, I actually studied electrical engineering, so I did a lot of hardware circuits, things like that. And, I did a few internships in Silicon Valley. At the time, AlphaGo had just sort of happened. This is like 2016, 2017. And so, RL was just, like, taking off… people hadn’t really heard of it outside of academia, including me. I had never heard of it.
>
> And it just kind of blew my mind that you could have sort of this, like, controlled agent that's learning. You know, as an electrical engineer, you learn a lot about traditional control systems, like, feedback controllers. But they're very traditional and rigid, you program them to solve one control task and then you have to do that for every new task. So, I think that appealed to my electrical engineering background, like having this agent that could just, like, kind of automatically adapt and you just solve one problem and it solves all of them. And so that was really exciting to me. And, so I just started doing some of that in my free time just for fun, like, reading books about machine learning and I just got so into it and I wanted to just completely change my career and do this instead.

### Rosanna: Would you say that your research interests in RL were very much influenced by your supervisor, or was that something you discovered on your own?

> Brett Daley: I think for me, it was very much on my own. I tend to be very independent with the problems I want to solve. So initially, deep RL was the cool thing to work on. But as I studied the theory more, especially reading Rich’s textbook, that’s when what I found the most interesting was not just about training a neural network, but like, how does the network get updated when it's receiving rewards? And then how do you attribute these rewards back to the different actions that were taken? So, this probably is the credit assignment problem now, but that part of reinforcement learning just became so interesting to me.

### Rosanna: Where did you first learn research?

> Brett Daley: I’ve done a bit of undergraduate research so that was probably the point where I’ve really learned how to do research and it was a little bit kind of like trial and error. Honestly, sometimes just trying to write a paper and getting feedback on it is a lot more effective for learning and you just have to start doing it. I never read any books that write, like, here’s how you do research, you know? You just have to start. I read a lot of papers, got an idea of what they're doing, and I think the key is not just copying them, but questioning the decisions they made, trying to see if you can replicate the experiments yourself, I think that's kind of how I learned. Another skill that's important is learning how to turn a research paper into a cool story. Like something that's very easy to sell or pitch to someone. And if you can't do that in a few sentences it might mean the paper is kind of too obscure and needs to be reworked a bit.

### Rosanna: How is research different when you were a PhD student and now that you’re working at Meta?

> Brett Daley: Academia and industry are different for sure, I also think there's varying degrees. I tend to work in the monetization org at Meta so it's more revenue- and product-driven than, for example, like FAIR, that does more fundamental AI research. You can do research, but you need to tie it into what you’re working on and it should be applicable to a product at some point. Since everything right now is about LLMs, if there's something you want to work on or research on you need to maybe tie it back to how LLMs learn, for example. As a PhD student I had more freedom in, like, individual products… I had more freedom to do very theoretical, mathematical research than I do now.

### Rosanna: How do you stay open-minded and decide what to focus on in a field that evolves as fast as AI?

> Brett Daley: Keeping in line with this goal of mine of making AI better. I think it is actually really valuable to learn different techniques in machine learning and I think a fallacy I've fallen into before, and something I’ve seen a lot of researchers do, is they get like almost too defensive of a particular type of AI algorithm. And I think it's okay to have a favourite — like mine is always going to be RL — because even throughout my time as a research scientist at Meta there have been so many things about LLMs that have just blown me away. So I think a really useful skill is to not necessarily be tied to one type of machine learning, but try to be open minded and explore different ones and borrow things from different fields. So yeah, for me, I'm trying to learn as much as possible and what's really nice about machine learning and math and computer science is that almost every idea is super general. So if you learn something in one domain it's very easy to move it to another and it's like as long as I can extract useful machine learning knowledge or insights there, there’s going to be a way to use that later.

### Rosanna: What does success look like as a research scientist?

> Brett Daley: This is a hard question to answer, I think people have a lot of different opinions about this. I personally think people over-index on, like, certain metrics, like h-index and things like that — these things encourage similarity. Like, the people who get the most conference publications or the most citations, they're usually people who lean into the current vibe of research and so I think people over-index on that. So I’ve just always passionately worked on what I think is interesting, because my values are about doing super original research as much as I can. To me, when you read a paper it should change your perspective on the field, which, to me, is a sign of a good research paper. You finish it, and you're like, “wow, I've never seen anything described in this way… that talks about or solves this problem”, and that is very hard to do.
`,
} satisfies InterviewContent;
