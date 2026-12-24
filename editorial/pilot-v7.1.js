// Transcribed from the approved historical editorial pilot v0.1.
const historicalPilot = {
  format: 'daily-english-library-historical-editorial-pilot',
  version: '0.1',
  sourceArticleBlob: '68c99e35825819fbe8614506b004d7dff5db0ce5',
  articles: [
    {
      canonicalId: 23, sourceIds: [23, 41], title: 'The Cost of Choice', category: 'Psychology',
      framework: 'Option value → comparison cost → counterfactual regret → value of information',
      coreIdea: 'A larger choice set creates opportunities but can also raise evaluation costs and regret; continued search should be justified by its decision value.',
      summaryZh: '选择的价值不只取决于选项数量，还取决于评估能力。更多选项扩大机会集合，却可能增加比较成本和反事实后悔；数字平台降低搜索摩擦时，也可能提高比较摩擦。通过先设置可接受标准、再比较新增信息的决策价值，可以在重要选择中保留探索空间，在日常选择中适时停止。选择过载并非普遍规律，具体效果取决于选项复杂度、偏好清晰度及决策情境。',
      lumen: [
        {id: 'p1', text: `On a quiet evening, you open a streaming service to watch a film. You read a few descriptions, play two trailers and save something for later. Forty minutes pass. There is no shortage of films, yet you have lost part of the evening you meant to enjoy.`},
        {id: 'p2', text: `More options can give us freedom. A person choosing among fifty courses may find a subject that would never appear in a list of five. But alternatives also ask something of us: a little more attention, another comparison, another decision about what matters. It is easier to choose when we already know what we want; it is harder when the choices themselves are supposed to help us discover our preferences.`},
        {id: 'p3', text: `Even after making a decision, alternatives do not necessarily disappear. You may remember a cheaper hotel, a more beautiful room or a better location, although no single hotel offered all three. In the imagination, the strengths of different possibilities can become a wonderful place that was never available to book.`},
        {id: 'p4', text: `One way out is to decide what would count as a satisfactory result before searching. A hotel that is safe, within budget and close enough to the places you want to visit may be a perfectly good choice. A decision about your career deserves more investigation than a choice of what to watch tonight.`},
        {id: 'p5', text: `Before reading another review, ask what it could actually change. If the answer is unclear, perhaps you already possess the information you need. The purpose of choice is to make life richer. It would be a strange victory to spend so much time choosing a life that there was little time left to live it.`}
      ],
      umbra: [
        {id: 'p1', text: `A streaming service with thousands of films offers substantial option value, but it also exposes the viewer to a greatly expanded decision space. Its practical value depends on the relationship between the available alternatives and the individual's capacity to evaluate them. Abundance alone is not a sufficient measure of welfare.`},
        {id: 'p2', text: `Search friction and comparison friction should be distinguished. A platform can make alternatives cheaper to discover while increasing the cognitive effort required to rank them. The effect depends on context: a clear preference, meaningful filters or easily comparable attributes may make a large set beneficial. An unfamiliar, multidimensional decision is more likely to impose substantial information-processing costs. Choice overload is therefore a conditional phenomenon rather than a universal law.`},
        {id: 'p3', text: `Satisfaction is influenced not only by the selected outcome but also by counterfactual reasoning. Visible foregone alternatives provide benchmarks against which it can be judged. In a complex choice set, people may mentally combine the desirable attributes of mutually exclusive options, constructing a reference point that no feasible alternative could satisfy. This can generate regret even when the original decision was reasonable.`},
        {id: 'p4', text: `Satisficing offers an alternative to exhaustive optimization: establish a threshold that reflects the real objective, then accept an option that meets it. For consequential or irreversible choices, a higher threshold and more extensive search may be justified. For low-stakes repeated decisions, exhaustive comparison may consume scarce attention without creating proportionate benefits.`},
        {id: 'p5', text: `The value-of-information principle gives a more general stopping rule. Additional information is worth collecting when its expected contribution to decision quality exceeds its acquisition, delay and evaluation costs. These quantities are rarely known exactly in ordinary life; the practical question is whether the next piece of evidence could meaningfully alter the choice. The objective is not to reduce variety indiscriminately, but to convert available possibilities into worthwhile decisions.`}
      ],
      extension: {id: 'extension-1', text: `Consider a search that can reveal one more candidate. The expected benefit comes from the chance of discovering an alternative that improves on the current best feasible choice, weighted by the size of that improvement. Search has diminishing informational returns only under particular conditions; discovering a new relevant dimension can make additional investigation valuable again. The stopping rule is therefore a decision principle, not a fixed number of options. It is also important to distinguish decision quality from subsequent satisfaction: regret is useful evidence about preferences, but it is not proof that the original decision was wrong.`, extension: true},
      glossary: [
        ['option value','选择权价值','p1'], ['comparison cost','比较成本','p2'], ['multidimensional','多维度的','p2'],
        ['counterfactual reasoning','反事实推理','p3'], ['foregone alternatives','被放弃的备选项','p3'], ['satisficing','满意化决策','p4'],
        ['value of information','信息价值','p5'], ['irreversible','不可逆的','p4']
      ]
    },
    {
      canonicalId: 3, sourceIds: [3, 13, 33, 53], title: 'The Language of Price', category: 'Business',
      framework: 'Price as cost → quality signal → status signal → credibility and demand',
      coreIdea: 'Price can simultaneously represent sacrifice, information and symbolic value, but signaling effects are conditional and constrained by credibility and affordability.',
      summaryZh: '价格既是购买成本，也可能是在信息不对称下推断质量的线索。品牌通过声誉、稳定体验和担保降低不确定性，同时可能提供身份表达与象征意义。高价格所传递的质量信号和地位信号必须区分；凡勃伦效应依赖特定动机和消费群体，并不推翻一般需求规律。企业需在销售规模与排他性之间权衡，评价定价效果时还要分离销量、收入、客户结构及其他市场变化。',
      lumen: [
        {id: 'p1', text: `Two white shirts hang beside each other in a shop. One costs twenty dollars, the other two hundred. The labels tell you little about the fabric. Before touching either shirt, you may already have formed an opinion about which one is better. A price has begun to speak before the object itself has had a chance.`},
        {id: 'p2', text: `A price tells us how much we must give up, but it can also suggest what we might receive. When we cannot judge quality directly, a familiar name, a reliable warranty or a well-established shop may offer reassurance. A brand can earn this trust through years of consistent experiences; the extra money is sometimes payment for lower uncertainty.`},
        {id: 'p3', text: `In the world of luxury, the meaning of a price becomes more complicated. A watch may tell the time, but it can also represent craftsmanship, history or a personal achievement. Its owner may enjoy its appearance privately or enjoy what others understand it to represent. We buy practical objects, but we also buy meanings.`},
        {id: 'p4', text: `This helps explain why some luxury companies keep products scarce. If being difficult to obtain is part of their appeal, selling an identical product to everyone may weaken that appeal. Yet scarcity can also be frustrating. A beautiful object does not become more beautiful simply because a shop makes people wait for it.`},
        {id: 'p5', text: `A higher price can establish expectations, but it cannot manufacture genuine quality. If a company raises its prices without improving the experience, some buyers may be persuaded initially and disappointed later. Behind every premium price is a promise. The more ambitious the promise, the more difficult it can be to keep.`}
      ],
      umbra: [
        {id: 'p1', text: `In a conventional demand model, price represents the sacrifice required to obtain a good. Under information asymmetry, it can additionally become an observable proxy for hidden characteristics. A buyer lacking direct evidence of quality may use price to update a prior belief, although the direction and accuracy of that inference depend on the market and available alternative signals.`},
        {id: 'p2', text: `Brand reputation can make a quality signal more credible. A firm with accumulated reputational capital faces future losses if it systematically disappoints customers. Consistent production, warranties and repeat purchases create mechanisms through which a premium may be connected to reliability. The signal is not self-validating: reputation may persist after quality declines, and consumers may also overpay for perceived reassurance.`},
        {id: 'p3', text: `Quality signalling differs from status signalling. In the former, a buyer interprets price as evidence about otherwise unobservable characteristics. In the latter, ownership of an expensive or recognizable object can contribute directly to symbolic utility. Conspicuous consumption and Veblen effects concern the latter mechanism; neither implies that all buyers of premium products are primarily motivated by social status.`},
        {id: 'p4', text: `For positional goods, part of the value may depend on relative ownership or perceived exclusivity. Luxury producers can consequently face a tension between expanding volume and preserving the scarcity on which differentiation partly depends. Artificial scarcity is not automatically beneficial: its cost includes forgone sales, customer frustration and the possibility that consumers regard the strategy as manipulative.`},
        {id: 'p5', text: `A price change may combine competing forces: a greater monetary sacrifice, revised quality expectations, altered status value and changed reference points. The net demand response depends on consumer heterogeneity and signal credibility. A Veblen effect is a special case, not a repeal of ordinary demand logic. It is also fragile when a premium is disconnected from the experience required to sustain it.`}
      ],
      extension: {id: 'extension-1', text: `An observed rise in revenue after a price increase does not establish upward-sloping demand. Revenue is price multiplied by quantity, so it can increase even as quantity falls. Establishing a causal effect requires an appropriate comparison with what would otherwise have happened, accounting for changing customers, competing prices, supply restrictions and broader market conditions. The four-part Price Decomposition—cost, quality signal, status signal and reference point—helps formulate hypotheses, but empirical evidence is still needed to distinguish the mechanisms.`, extension: true},
      glossary: [
        ['information asymmetry','信息不对称','p1'], ['observable proxy','可观测的代理指标','p1'], ['reputational capital','声誉资本','p2'],
        ['warranty','保修；担保','p2'], ['conspicuous consumption','炫耀性消费','p3'], ['positional good','地位商品','p4'],
        ['exclusivity','排他性；独特性','p4'], ['consumer heterogeneity','消费者异质性','p5']
      ]
    },
    {
      canonicalId: 47, sourceIds: [47, 54, 58], title: 'The Productivity Paradox', category: 'Technology & AI',
      framework: 'Unit cost reduction → induced demand → bottleneck shift → changing expectations → outcome',
      coreIdea: 'A faster task does not guarantee more useful outcomes or free time: evaluate workload, induced demand, downstream constraints and incentives at the system level.',
      summaryZh: '技术提高单个任务的效率，不等于整个工作系统获得同等生产率提升，也不一定增加空闲时间。单位成本下降可能诱发更多任务，生成环节的瓶颈则转向审核、协调、判断和专业知识。组织的考核标准也可能吸收效率红利。评估工具时，应拆解任务链，测量单位成本、总需求、下游工作及最终成果，并关注长期专业能力培养。效率改善与工作负担上升可以同时存在，但反弹效应并非必然抵消所有收益。',
      lumen: [
        {id: 'p1', text: `Imagine finishing a task that normally takes an afternoon in less than half an hour. You close the document, expecting to enjoy the extra time. Instead, three new tasks arrive. The improvement in speed is real, but the promised quiet afternoon has vanished.`},
        {id: 'p2', text: `Technology makes many kinds of work easier. When something becomes easier to produce, however, we may start producing more of it. A report that once seemed too expensive to prepare becomes a reasonable request. An email that can be drafted in seconds becomes one more email that somebody else must read.`},
        {id: 'p3', text: `Artificial intelligence can write a first draft almost immediately, but someone still needs to decide whether it is accurate, relevant and suitable for the reader. If ten drafts arrive where there used to be one, choosing among them may become the hardest part of the work. The difficulty has not necessarily disappeared; it may have moved.`},
        {id: 'p4', text: `Expectations change too. Yesterday's impressive performance becomes today's ordinary standard. A team that once delivered a report every week may be expected to deliver one every day. Some organizations use the saved time to reduce working hours; others expand the amount of work. Technology itself does not decide which outcome will occur.`},
        {id: 'p5', text: `Faster production is valuable when it helps us solve problems, improve decisions or create something worth using. Before celebrating a tool that generates twice as much material, ask what happens to that material next. A genuinely productive afternoon need not end with a larger pile of documents.`}
      ],
      umbra: [
        {id: 'p1', text: `Task-level acceleration does not imply an equivalent gain in system-level productivity. A workflow consists of interdependent stages, and final throughput depends on the capacity of its binding constraints. Increasing production capacity at a non-constrained stage can create a growing inventory of unfinished intermediate work rather than more completed outcomes.`},
        {id: 'p2', text: `Declining unit costs can induce additional demand. Tasks previously considered uneconomic become feasible, increasing the volume of attempted work. This resembles the rebound effect: efficiency gains alter incentives and consequently aggregate resource use. The extent of the rebound is an empirical question; increased volume may absorb part of the saving, leave substantial savings intact or in some circumstances increase total resource use.`},
        {id: 'p3', text: `Generative AI illustrates how scarcity can migrate. Once drafting becomes abundant, review capacity, domain expertise and human judgment may become binding constraints. Increasing upstream throughput while leaving downstream capacity unchanged can extend queues and introduce coordination costs. Moreover, verification effort depends on output reliability and the consequences of error, not merely the length of an AI-generated document.`},
        {id: 'p4', text: `Organizations may incorporate technological gains into performance expectations, rewriting their baselines and reallocating the benefits of faster production. Whether those gains appear as leisure, lower prices, higher output or profit depends on institutional incentives and contractual arrangements. An increase in activity metrics is not sufficient evidence that the underlying objective has improved.`},
        {id: 'p5', text: `Meaningful evaluation requires an end-to-end measurement boundary. Decompose the workflow, identify its current constraint, estimate task-level savings and induced demand, then assess downstream costs and completed outcomes. The relevant objective may be correctly resolved customer requests or reliable analytical conclusions rather than documents generated. Efficiency, productivity and available time should remain distinct measures.`}
      ],
      extension: {id: 'extension-1', text: `Automation may alter the development of expertise as well as the current production process. If first-pass research, drafting and routine analysis previously gave junior workers opportunities to practice judgment, eliminating these activities can change the learning pipeline. The effect is not necessarily negative: deliberate feedback and supervised use may provide alternative practice. Training should therefore be treated as a separate organizational objective and evaluated over a longer horizon than immediate output.`, extension: true},
      glossary: [
        ['binding constraint','约束系统产出的瓶颈','p1'], ['throughput','吞吐量；单位时间产出','p1'], ['induced demand','诱发需求','p2'],
        ['rebound effect','反弹效应','p2'], ['downstream','下游环节的','p3'], ['verification','核实；验证','p3'],
        ['performance baseline','绩效基准','p4'], ['measurement boundary','衡量边界','p5']
      ]
    },
    {
      canonicalId: 11, sourceIds: [11,25,51], title: "The Price of Convenience", category: "Business",
      framework: "Access → recurring revenue → default renewal → cancellation friction → active repurchase",
      coreIdea: "Subscription access can create real value and predictable revenue, but automatic renewal changes the decision architecture; retention alone cannot distinguish value from inertia.",
      summaryZh: "订阅将一次性购买变为持续付费获得使用权，为消费者降低初始成本、为企业提供可预测的经常性收入。自动续费既能免去重复决策，也可能让低显著性的小额支出因惯性和取消摩擦不断累积。评估是否续订时应关注未来价值、选择权价值及真实迁移成本，而非已经支付的沉没成本；企业则需区分真正的客户价值与由摩擦造成的留存。主动重新购买检验：假设订阅今晚到期，以同样价格重新购买是否仍然值得？再计入真实迁移成本。",
      lumen: [
        {id: "p1", text: "At the end of the month, a bank statement arrives. There is a music service, a cloud storage plan, a design app and a streaming subscription whose last film you watched in September. None of the charges seems particularly large. Together, however, they have quietly become part of the cost of living."},
        {id: "p2", text: "There is much to like about subscriptions. Instead of buying equipment or software outright, we can pay for access when ownership would be expensive or impractical. Companies gain a more predictable stream of income and a reason to keep their services useful. The arrangement can suit both sides remarkably well."},
        {id: "p3", text: "Automatic renewal changes one small but important detail. When a subscription begins, we make a decision; when it renews, we may make no decision at all. Cancelling means remembering a password, finding the right page and deciding whether we might need the service next month. It is easy to postpone that little task."},
        {id: "p4", text: "An unused subscription is not necessarily a bad purchase. A cloud backup may be worth paying for precisely because we seldom need to restore a file. Nor is changing services always free: our notes, playlists and work may have become part of a particular system. The question is what the service will do for us from today onward."},
        {id: "p5", text: "Imagine that all your subscriptions expire tonight without losing any data. Tomorrow morning, which would you deliberately buy again at their current prices? The thought experiment does not settle every decision, but it makes an invisible choice visible. Convenience is most valuable when it helps us keep what we want, rather than quietly choosing for us."}
      ],
      umbra: [
        {id: "p1", text: "Subscriptions transform occasional transactions into recurring cash flows. A low monthly fee may have limited salience when considered separately; aggregating several commitments over a common annual measurement window reveals their cumulative opportunity cost. The economic burden is unchanged by the way it is presented, but its psychological visibility may differ."},
        {id: "p2", text: "The subscription model separates access from ownership. Customers avoid some initial capital expenditure and can receive ongoing maintenance or updates. Providers benefit from recurring revenue and more predictable cash flows, potentially supporting long-term investment. These advantages are conditional on the service's continuing usefulness, the contractual terms and the costs of exit."},
        {id: "p3", text: "Renewal by default changes decision architecture. Initial enrollment requires an active choice, whereas continued payment may require only inaction. Even modest cancellation friction can encourage status quo bias, especially when individual charges are small relative to the effort required to reconsider them. High retention rates may consequently reflect genuine customer satisfaction, inertia or a combination of the two."},
        {id: "p4", text: "A forward-looking decision should exclude sunk costs while incorporating real future benefits and switching costs. An infrequently used service may have option value if access is valuable in a rare but important situation. Stored files, learned workflows and other accumulated assets can make migration costly. The relevant comparison is between available alternatives from the present date, not between their original purchase prices."},
        {id: "p5", text: "The active repurchase test resets the default: would the consumer voluntarily acquire the same service today at the prevailing price, assuming equivalent access to their existing assets? Reintroduce actual switching costs and any option value that the hypothetical scenario excludes. For providers, separating voluntary renewal from renewal driven by inertia can reveal whether customer retention is a meaningful measure of lasting value."}
      ],
      extension: {id: "extension-1", text: "Suppose a subscription costs $12 per month and another $8, both of which renew continuously. Together they cost $240 a year, excluding taxes or changes in pricing. Annualizing the payments changes the measurement window rather than the underlying obligation. The same principle applies to business metrics: recurring revenue is useful for assessing stability, but a rise in retention after a cancellation process becomes harder does not, by itself, demonstrate improved satisfaction. Compare customer outcomes, voluntary renewals and exit experiences before attributing the change to better service.", extension: true},
      glossary: [
        ["recurring revenue","经常性收入","p2"],
        ["salience","显著性；引人注意的程度","p1"],
        ["measurement window","衡量时间窗口","p1"],
        ["capital expenditure","资本性支出","p2"],
        ["decision architecture","决策结构","p3"],
        ["cancellation friction","取消摩擦","p3"],
        ["switching cost","转换成本","p4"],
        ["voluntary renewal","主动续订","p5"]
      ]
    },
    {
      canonicalId: 16, sourceIds: [16,28], title: "The Invisible Payment", category: "Finance",
      framework: "Payment visibility → temporal separation → present bias → affordability and deliberate friction",
      coreIdea: "Payment design can change how costs are experienced without changing total cost; ease of payment and affordability are different questions.",
      summaryZh: "现金、刷卡、移动支付和先买后付不仅在技术上不同，也改变支付成本的显著性和消费与付款的时间关系。支付痛感减弱、心理账户和当下偏误可能让消费者更关注每期金额而忽视总价与未来义务。分期可提供真实现金流便利，但需单独评估总成本、到期义务及违约后果；有价值的决策摩擦应放在重要支出之前，避免把支付便利误当成负担能力。",
      lumen: [
        {id: "p1", text: "At a small café, paying with cash means watching a banknote disappear into a till. At the same counter, a tap of your phone is over almost before you notice it. The coffee is the same and so is its price. Yet the two purchases can feel surprisingly different."},
        {id: "p2", text: "Cash makes the transfer visible. A card or phone can make paying feel like a brief interruption between choosing something and receiving it. This is not necessarily a problem: nobody needs to spend five minutes thinking about each cup of coffee. The difficulty begins when larger decisions come to feel just as effortless."},
        {id: "p3", text: "Consider an item priced at $240, with an alternative of four interest-free payments of $60. For someone whose income arrives regularly, spreading payments may be useful. But the smaller number can also change the way the purchase is judged. It may seem affordable because today's payment is manageable, even when tomorrow's commitments have already begun to accumulate."},
        {id: "p4", text: "The attraction of paying later is partly psychological. We experience the reward now while the obligation belongs to the future. A future version of ourselves can seem richer, more disciplined or less busy than the person making the purchase. In practice, that future person may already have other bills to pay."},
        {id: "p5", text: "Payment systems should make ordinary transactions easy. For a larger purchase, however, a small moment of reflection may be worth keeping: what is the total price, when will the money leave, and what else will that payment compete with? Something can be easy to buy without being easy to afford."}
      ],
      umbra: [
        {id: "p1", text: "Payment methods differ not only in transaction speed but also in cost salience and the psychological experience of spending. The pain of paying describes the negative affect associated with surrendering money. Its intensity can vary with the visibility and timing of payment; it should not be treated as a fixed response shared equally by every consumer."},
        {id: "p2", text: "Digital payment systems reduce execution friction by removing steps such as counting cash or entering details. They may also reduce decision friction, the pause in which a consumer re-evaluates a proposed purchase. These are distinct functions: unnecessary implementation effort can be eliminated without necessarily eliminating useful opportunities for reflection."},
        {id: "p3", text: "Buy now, pay later (BNPL) separates acquisition from settlement. An alternative framing of $240 as four payments of $60 may alter the perceived magnitude of the commitment even when nominal total cost is unchanged. Installments can provide legitimate liquidity flexibility, but affordability depends on future cash flows, concurrent obligations, contractual fees and the consequences of missed payments."},
        {id: "p4", text: "Present bias offers one explanation for systematically prioritizing immediate benefits over deferred costs. Mental accounting can reinforce the effect when each installment is evaluated in isolation or assigned to a different budget period. Accumulating obligations across services can obscure aggregate exposure. Delayed costs are real commitments rather than isolated choices made anew in each period."},
        {id: "p5", text: "A useful payment decision separates convenience, total financial cost and the timing of required cash flows. Selective decision friction—such as a clear disclosure of total outstanding commitments before a consequential purchase—may improve evaluation without making routine transactions unnecessarily difficult. The objective is informed control, not the maximization of payment friction."}
      ],
      extension: {id: "extension-1", text: "A simplified comparison illustrates the distinction. A purchase paid immediately at $240 and one paid in four interest-free installments of $60 have the same nominal total, assuming no fees. Their timing differs, and therefore so may their economic present value and liquidity implications. If several installments overlap, however, the relevant budget question is their combined due dates and amounts, not the size of the newest payment. A comparison should also include the actual terms rather than assuming that every deferred-payment arrangement is free.", extension: true},
      glossary: [
        ["pain of paying","支付痛感","p1"],
        ["cost salience","成本显著性","p1"],
        ["execution friction","执行摩擦","p2"],
        ["decision friction","决策摩擦","p2"],
        ["settlement","结算；清偿","p3"],
        ["liquidity flexibility","流动性灵活性","p3"],
        ["present bias","当下偏误","p4"],
        ["outstanding commitments","尚未履行的付款义务","p5"]
      ]
    },
    {
      canonicalId: 24, sourceIds: [24,38], title: "The Illusion of Free", category: "Consumer Psychology",
      framework: "Zero-price effect → mental accounting → reference point → target substitution → counterfactual evaluation",
      coreIdea: "Zero prices and reward thresholds can redirect attention from total value toward avoiding a salient charge or reaching a target; compare complete alternatives.",
      summaryZh: "零价格的心理吸引力有时超出普通降价，但免费商品可能伴随时间、注意力、数据或额外购买成本。满额免邮通过心理账户、参照点和避免损失的动机，把原本判断商品价值的目标替换为达到门槛。比较方案时应考虑最终总支出和额外商品的真实价值。企业也不能仅凭客单价增长认定免邮政策有效，还需考虑运费补贴、商品利润、订单转换及反事实对照。",
      lumen: [
        {id: "p1", text: "A shopping cart contains something you need for $32. Shipping costs $6, unless the order reaches $50. You spend another few minutes browsing and add a $19 item to unlock free delivery. The shipping charge disappears. The total rises from $38 to $51."},
        {id: "p2", text: "The word free has a peculiar charm. A free sample can be delightful, and a free service may genuinely make life easier. But free sometimes describes only one part of a transaction. There may be time to spend, information to share or something else to purchase before the reward becomes available."},
        {id: "p3", text: "Shipping feels different from buying an object. An extra item arrives in a parcel and can be used or enjoyed; the delivery charge seems to buy nothing that remains in our hands. Spending $19 on an item can therefore feel more satisfying than paying $6 for delivery, even when the first option costs more."},
        {id: "p4", text: "Once the free-shipping threshold appears, the decision can quietly change. We stop asking whether another item is worth owning and begin asking whether we are close enough to the target. The little progress bar becomes a goal in its own right. Reaching it can feel like success, independent of what we originally wanted."},
        {id: "p5", text: "If the extra item is something you would otherwise buy, adding it may be sensible. If it is something you will barely use, the free delivery may be far less valuable than it appears. Before celebrating the disappearing charge, look at the complete basket. A good offer should help you achieve your purpose, not persuade you to adopt a new one."}
      ],
      umbra: [
        {id: "p1", text: "The zero-price effect describes the possibility that eliminating a price produces a disproportionately attractive response relative to an ordinary price reduction. The effect depends on context and is not equivalent to a general preference for spending more. A conditional zero price, such as free shipping above a minimum order value, must be evaluated as part of the complete transaction."},
        {id: "p2", text: "Monetary price is only one component of opportunity cost. A nominally free product may require attention, time, personal data or complementary purchases. Some offers reduce genuine barriers to participation; others recover costs through a different revenue mechanism. Evaluating the offer requires identifying which quantities are actually zero and which costs have merely moved elsewhere."},
        {id: "p3", text: "Mental accounting can cause consumers to evaluate shipping and merchandise as separate categories of spending. A delivery fee may be experienced as an unattractive surcharge, whereas additional merchandise offers tangible utility. Reference dependence and loss aversion may reinforce the wish to avoid a charge once free delivery has become an expected outcome. These mechanisms can coexist without explaining every customer's behavior."},
        {id: "p4", text: "The reward threshold can induce target substitution. An easily measurable intermediate condition, reaching a particular order value, displaces the original objective of purchasing goods with sufficient net benefit. Comparing the $38 basket against the $51 basket reveals an incremental expenditure of $13. The decisive question is whether the incremental merchandise offers at least that much additional value, taking relevant future needs into account."},
        {id: "p5", text: "For a retailer, a free-shipping policy may increase conversion, average order value or customer satisfaction, while also changing delivery costs and margins. An increase in average order value does not establish profitability or show that the policy caused the increase. Counterfactual evaluation should compare alternative policies and their overall outcomes. Incentive design is successful when reaching the target contributes to the true objective rather than replacing it."}
      ],
      extension: {id: "extension-1", text: "The same logic applies to loyalty points and performance targets. A reward can be valuable when the actions needed to earn it are consistent with the original objective. If eligibility itself becomes the objective, however, the associated metric can become a poor measure of real progress. Goodhart's law provides a useful caution about turning measures into targets. In evaluating a promotion, a randomized comparison or a credible alternative design can help distinguish the policy's effects from seasonality, shifts in the customer mix and other concurrent changes.", extension: true},
      glossary: [
        ["zero-price effect","零价格效应","p1"],
        ["conditional zero price","有条件的零价格","p1"],
        ["complementary purchases","互补性购买","p2"],
        ["mental accounting","心理账户","p3"],
        ["reference dependence","参照依赖","p3"],
        ["target substitution","目标替代","p4"],
        ["incremental expenditure","增量支出","p4"],
        ["counterfactual evaluation","反事实评估","p5"]
      ]
    },
    {
      canonicalId: 4, sourceIds: [4,27], title: "The Attention Market", category: "Technology",
      framework: "Information abundance → attention scarcity → monetization → engagement incentives → opportunity cost",
      coreIdea: "Digital information is abundant while attention remains scarce; platform design reflects business incentives, which may or may not align with the user's purposes.",
      summaryZh: "信息的复制与分发成本下降，并未同步增加人的注意力和时间。广告支持的平台可将停留时间及互动转化为广告机会；推荐、通知等设计会受到这种激励影响。互动指标可以衡量服务的一部分价值，也可能偏离用户实际目标。订阅与交易型平台的激励不同，却并不天然与用户一致。评估数字产品时，可追问信息供给、谁从注意力获益、优化目标，以及注意力投入带来的机会成本。",
      lumen: [
        {id: "p1", text: "You open your phone to reply to a single message. Someone has shared a film clip; below it is a conversation about the clip, and at the end of that conversation is another recommendation. Twenty minutes later, you are looking at a photograph of a city you have never visited. You cannot quite remember why you picked up the phone."},
        {id: "p2", text: "For centuries, gaining access to information required money, travel or considerable patience. Today an enormous collection of books, films and conversations can fit inside a pocket. Yet nobody has acquired a longer day. The thing that has become scarce is not something to read, but the time and concentration needed to read it."},
        {id: "p3", text: "A free social platform can provide genuine enjoyment while earning money from advertising. The longer its visitors remain interested, the more opportunities it may have to show relevant advertisements. A recommendation that discovers a beautiful song for you may simultaneously serve a perfectly ordinary business purpose."},
        {id: "p4", text: "The difficulty arises when a service starts to measure its success through the amount of attention it receives. A student spending ten minutes finding a useful explanation might obtain more value than someone watching an hour of distracting videos. In a different service, such as a subscription app, a short successful visit might be exactly what the company wants, provided the user finds enough value to return."},
        {id: "p5", text: "Rather than trying to avoid every distraction, it helps to notice what a visit has cost and what it has given you. A conversation with a friend, an excellent article or an hour spent watching a film can all be worthwhile. The question is whether you would have made the same choice had nothing been competing so persistently for your gaze."}
      ],
      umbra: [
        {id: "p1", text: "The attention economy emerges from an asymmetry between the expanding supply of information and limited human attention. Digital distribution can reduce the marginal cost of copying content without reducing the time required to interpret it. Attention thus becomes a scarce input to consumption, learning and production, even where the monetary price of information approaches zero."},
        {id: "p2", text: "Scarcity creates an opportunity cost. Time devoted to one activity cannot be simultaneously allocated in full to other incompatible activities, and switching among tasks may impose additional cognitive costs. The abundance of alternatives can amplify comparison friction: discovering more information is not necessarily equivalent to acquiring more useful knowledge."},
        {id: "p3", text: "Advertising-supported platforms can monetize attention through impressions, clicks and other opportunities to reach potential customers. Personalization and recommendation systems consequently serve two related functions: matching users with relevant material and supporting the commercial objective of the platform. When these objectives overlap, recommendation quality can benefit both parties."},
        {id: "p4", text: "The potential conflict is a measurement problem. Engagement metrics, such as session length or interaction counts, can be useful proxies for user value, but they do not fully capture whether a visitor achieved an intended goal. Business models also differ: subscriptions depend on continued willingness to pay, while marketplace platforms may emphasize completed transactions. None of these incentives guarantees alignment with user welfare."},
        {id: "p5", text: "An incentive audit asks who benefits when attention is captured, what behavior the system measures and how that behavior relates to the user's actual objective. The appropriate response need not be maximum abstention: some content provides high informational or recreational value. The relevant question is net benefit after considering the opportunity cost and the quality of time displaced."}
      ],
      extension: {id: "extension-1", text: "A recommendation system can shape the environment from which it subsequently learns. More exposure may produce more clicks, which may then lead to further exposure. Observed engagement is therefore partly a result of previous allocation, not merely an independent measure of underlying preference. A useful evaluation would compare outcomes such as successful searches, satisfaction or learning, alongside engagement. When a metric becomes the target, its relationship with the original goal can change; this is the measurement concern behind Goodhart's law.", extension: true},
      glossary: [
        ["attention economy","注意力经济","p1"],
        ["marginal cost","边际成本","p1"],
        ["opportunity cost","机会成本","p2"],
        ["comparison friction","比较摩擦","p2"],
        ["monetize","将……变现","p3"],
        ["advertising-supported platform","广告支持型平台","p3"],
        ["engagement metric","互动指标","p4"],
        ["incentive audit","激励审计","p5"]
      ]
    },
    {
      canonicalId: 21, sourceIds: [21,44], title: "Following the Crowd", category: "Psychology",
      framework: "Uncertainty → social proof → correlated signals → reinforcing exposure → independence check",
      coreIdea: "Social information can reduce search costs, but imitation and social pressure can make a visible majority less informative than the number suggests.",
      summaryZh: "社会证明在信息不足时是合理的低成本判断工具，但热门度既可能源于质量，也可能由早期曝光、模仿与平台排序共同创造。信息级联发生时，后来的判断依赖前人的行为，数量增加并不意味着独立证据增加。应区分信息性影响和规范性影响；前者源于对他人信息的推断，后者源于归属与声誉压力。面对共识，可做 Independence Check：判断的来源是否独立、是否共享证据、是否受同一排序或奖励驱动，以及有什么直接证据能够改变结论。",
      lumen: [
        {id: "p1", text: "Two restaurants face each other across an unfamiliar street. Their menus look much the same, but one has a queue while the other is almost empty. Without tasting either kitchen's food, you already have a reason to prefer the busy one. Perhaps everyone waiting outside knows something you do not."},
        {id: "p2", text: "Other people's choices are often useful. Reading hundreds of books before choosing one would defeat the purpose of looking for something to read. A friend's recommendation or a thoughtful review can save hours of investigation. In an uncertain world, borrowing information from others is sometimes a sensible thing to do."},
        {id: "p3", text: "But imagine that the queue began because the first two customers happened to arrive together. The next person saw them and joined, and the next person saw three. By the evening, a long line has formed. What looked like twenty separate recommendations may contain much less than twenty separate judgments."},
        {id: "p4", text: "There is another reason to follow a crowd. Someone may order the same thing as their friends because they do not want to seem difficult. From a distance, the choice looks like agreement about quality; in reality, it may be an agreement to avoid an awkward conversation. The number of people making a choice does not reveal why they made it."},
        {id: "p5", text: "The useful question is not simply whether many people believe something. It is how they came to believe it. A collection of independent observations may tell us far more than a thousand repetitions of a single opinion. The crowd is worth listening to, but sometimes it is worth asking who spoke first."}
      ],
      umbra: [
        {id: "p1", text: "Social proof is a decision heuristic in which observed behavior serves as evidence about an uncertain state of the world. When direct assessment is expensive, observing a predecessor's choice can lower information costs. The heuristic is particularly useful when other people possess relevant private information or experience unavailable to the observer."},
        {id: "p2", text: "Search costs and comparison friction make comprehensive evaluation impractical in many environments. Reviews, rankings and recommendations can summarize useful information. Their informational value depends, however, on the reliability and relevance of the underlying judgments, not merely on the convenience of the summary."},
        {id: "p3", text: "An information cascade can arise when sequential decision-makers place greater weight on observed earlier actions than on their own private signals. Later choices then reflect earlier choices rather than adding independent evidence. In a digital marketplace, early engagement can generate more visibility, creating positive feedback and potentially magnifying small initial differences. Popularity can be both an outcome and a cause."},
        {id: "p4", text: "Informational influence and normative influence have different mechanisms. The first occurs when an individual believes others may possess better evidence. The second occurs when conformity avoids social or reputational costs, even if private beliefs remain unchanged. An observed consensus can contain both mechanisms; participation counts alone cannot identify either one."},
        {id: "p5", text: "The independence check evaluates whether apparent agreement reflects distinct observations, shared information or direct imitation. Correlated signals provide less incremental evidence than equally reliable independent signals. Practical safeguards include collecting judgments before exposing participants to a ranking, checking primary evidence and comparing predictions against outcomes. The objective is calibrated reliance on social information rather than rejection of the crowd."}
      ],
      extension: {id: "extension-1", text: "Suppose ten people independently inspect a product and nine find it satisfactory. Compare that with ten people who merely share the same favorable review. The visible agreement may look identical, but the second group has fewer independent observations. Nor does independence alone guarantee accuracy: separate observers may still share a systematic blind spot. Platform operators should distinguish evidence of quality from exposure effects. A high ranking can create additional purchases and reviews, so a relationship between ranking and sales does not, by itself, establish that the system simply discovered superior products.", extension: true},
      glossary: [
        ["social proof","社会证明","p1"],
        ["decision heuristic","决策启发式","p1"],
        ["private information","私人信息；个体掌握的信息","p1"],
        ["search cost","搜索成本","p2"],
        ["information cascade","信息级联","p3"],
        ["normative influence","规范性影响","p4"],
        ["informational influence","信息性影响","p4"],
        ["correlated signals","相关信号","p5"]
      ]
    },
    {
      canonicalId: 37, sourceIds: [37,50], title: "The Limits of Trust", category: "Technology & AI",
      framework: "Suggestion → reduced verification → complementary error → disagreement diagnostic → calibrated decisions",
      coreIdea: "AI output should be treated as a proposal whose trustworthiness depends on evidence, context and consequences; independent human disagreement can trigger targeted verification.",
      summaryZh: "AI 降低获取答案的执行摩擦，但也可能降低主动核验的意愿，引发自动化偏误。AI 与人类结合是否提高可靠性，取决于错误模式是否互补，而非判断数量或单方平均准确率。分歧可以成为选择性核验的触发器，需要诊断信息差异、目标差异、环境变化或共同偏误，不能机械地判定某一方错误。对重要判断，应将预测与真正目标区分，关注校准、代理指标、数据反馈和后果；最终责任由合适的决策主体承担。",
      lumen: [
        {id: "p1", text: "You ask an AI system to explain a difficult question. Within seconds it presents an orderly answer, complete with confident explanations. You may feel an immediate sense of relief. There is a temptation to stop thinking at precisely the moment when thinking becomes most important."},
        {id: "p2", text: "The machine has made obtaining an answer easier. That is one of its great advantages. But an answer may depend on a missing fact, an incomplete assumption or an outdated understanding of the situation. A thoughtful reader can appreciate the speed of the response while remaining curious about what supports it."},
        {id: "p3", text: "Imagine an instructor checking a student's unusual solution. The software identifies the unfamiliar approach as an error, while the instructor remembers a theorem that might justify it. In another case, the computer may notice a pattern the instructor overlooked. Collaboration is valuable when the two bring different evidence or abilities to the same problem."},
        {id: "p4", text: "Disagreement need not become an argument about which side is generally smarter. It may be a reason to reopen the source, examine the assumptions, or clarify the purpose of the question. For a small and reversible decision, that examination can be brief. For something consequential, the cost of being wrong may justify a much more careful check."},
        {id: "p5", text: "The most useful question to ask a confident answer may be what would change it. A second is what will happen if it proves mistaken. Neither requires distrust of every machine nor faith in every human. Good judgment involves knowing when agreement is enough, when disagreement deserves attention, and when we simply need better evidence."}
      ],
      umbra: [
        {id: "p1", text: "Automation bias describes a tendency to favor automated recommendations, sometimes overlooking contradictory evidence. A fluent, apparently precise answer can reduce the perceived need for verification even when its reliability is uncertain. Ease of acquisition is therefore distinct from epistemic reliability: eliminating execution friction need not imply eliminating useful decision friction."},
        {id: "p2", text: "An AI recommendation can be treated as a hypothesis supported by particular data and assumptions. Its relevance depends on the task and conditions of deployment. Distribution shift may reduce performance when the environment differs from the one in which the system was evaluated. Calibration concerns the correspondence between expressed confidence and actual reliability; confident presentation alone does not establish good calibration."},
        {id: "p3", text: "Human-AI collaboration can create value through complementary error patterns. If humans recognize some mistakes a model makes, and the model detects some mistakes humans make, a suitably designed combination may improve decisions. If human judgments simply reproduce the model's recommendation, the second judgment offers little independent information. Overall average accuracy is insufficient: the joint pattern of errors matters."},
        {id: "p4", text: "Verification capacity is scarce. Disagreement can serve as a verification trigger, but it is not conclusive evidence that either party is wrong. A disagreement diagnostic separates missing information, differing objectives, distribution shift, correlated errors and genuine uncertainty. The response should consider consequences and the expected benefit of checking; high-stakes outcomes may warrant verification even when both sides agree."},
        {id: "p5", text: "Prediction should also be distinguished from the objective it serves. An automated system can predict a convenient proxy accurately while failing to capture the underlying goal. When recommendations influence actions and those actions influence the data collected for future training, feedback may reinforce existing patterns. Evaluate the joint decision process against relevant outcomes, clarify human oversight responsibilities and preserve routes for correction."}
      ],
      extension: {id: "extension-1", text: "A useful experimental comparison evaluates three arrangements: the model alone, human judgment alone and a defined collaboration protocol. Measure not only average accuracy but also consequential errors, independent error patterns, verification time and the handling of uncertain cases. Initial judgments collected before revealing the model's answer can make independence easier to assess. Agreement between two systems sharing similar assumptions should not create an automatic exemption from review. The collaboration protocol is successful only if its additional checks and decisions improve the objective that matters, relative to their costs.", extension: true},
      glossary: [
        ["automation bias","自动化偏误","p1"],
        ["epistemic reliability","认知或知识判断的可靠性","p1"],
        ["distribution shift","分布偏移","p2"],
        ["calibration","校准；置信度与实际可靠性的匹配","p2"],
        ["complementary error","互补性错误","p3"],
        ["joint pattern of errors","联合错误模式","p3"],
        ["verification trigger","核验触发条件","p4"],
        ["human oversight","人工监督","p5"]
      ]
    },
    {
      canonicalId: 22, sourceIds: [22,39], title: "What It Means to Be Richer", category: "Finance & Economics",
      framework: "Nominal income → real purchasing power → reference point → recurring spending → flow-to-stock conversion",
      coreIdea: "Income growth, purchasing power, wealth accumulation and well-being are distinct measures; a raise can improve one without proportionately improving the others.",
      summaryZh: "工资涨幅是名义收入变化，真实购买力还取决于物价、税后收入及个人消费结构。生活方式膨胀和享乐适应可能提高个人参照点，将原本的改善变成新的正常状态，但有价值的消费也能带来真实福利。工资是流量，净资产是存量；新增收入如何在当前消费、偿债和财富积累之间分配，会改变长期选择空间。Flow-to-Stock Conversion 用于观察短期资源流量如何沉淀为资产、能力或选择权，并非要求所有新增收入都必须储蓄。",
      lumen: [
        {id: "p1", text: "The email says that your salary will rise by eight percent next year. For a moment, the number seems to contain several possible futures: a better apartment, a holiday, a little less anxiety about the bills. Yet when the year arrives, the change in your life may feel much smaller than the change on the payslip."},
        {id: "p2", text: "Part of the explanation lies in prices. If rent, groceries and transport have become more expensive, the same amount of money buys less than before. A larger salary may genuinely improve what you can afford, but it does not tell you by exactly how much. Taxes and the things you actually purchase also matter."},
        {id: "p3", text: "Then there is the quieter change in what feels normal. You move somewhere closer to work, begin eating at a favorite restaurant more often, and replace the old chair that made your back hurt. These changes can be worthwhile. After a while, however, yesterday's luxuries begin to feel like ordinary parts of life, and giving them up may feel like losing something."},
        {id: "p4", text: "Income arrives over time. Wealth, by contrast, is something accumulated by a particular date. Two people earning the same extra amount can experience quite different futures. One may use it for better experiences today; another may reduce debt or build assets that provide choices later. Neither the size of the raise nor the size of a bank balance tells the whole story of a person's well-being."},
        {id: "p5", text: "Some of the best things money buys never appear as possessions: a shorter commute, more time with family, or the ability to become good at something. Being richer can mean enjoying a better present, possessing more resources for the future, or simply having more freedom to choose. Those are related achievements, but they are not quite the same."}
      ],
      umbra: [
        {id: "p1", text: "Nominal income measures monetary receipts over a specified period. A percentage increase in nominal wages is therefore not an immediate measure of improved living standards. Comparing welfare across periods requires distinguishing changes in monetary income, purchasing power, expenditure commitments and accumulated resources."},
        {id: "p2", text: "Real income adjusts nominal income for changes in the relevant price level. If nominal wages increase by 8 percent while a representative price index increases by 5 percent, the corresponding real wage increase is approximately 2.9 percent, calculated as 1.08 divided by 1.05 minus one. An individual household's experience may differ from the representative basket; after-tax income and its particular consumption mix also affect affordability."},
        {id: "p3", text: "Lifestyle inflation describes the tendency for expenditure to rise alongside income, sometimes through habitual increases in recurring commitments. Hedonic adaptation can make improvements feel ordinary, while reference dependence and loss aversion can make their subsequent removal feel disproportionately unpleasant. The mechanism does not imply that additional consumption is wasteful: expenditure can generate substantial utility, including reduced travel time or improved living conditions."},
        {id: "p4", text: "The stock-flow distinction clarifies the link between income and wealth. Income is a flow; net worth, the value of assets less liabilities at a given date, is a stock. Net worth changes through saving, asset valuation changes and other adjustments. Repaying principal from current income rather than consuming it can be a form of saving; using existing cash to repay principal alone leaves net worth unchanged. In a simplified cash-flow example, durable increases in spending can absorb an income gain and limit the additional resources available for future accumulation."},
        {id: "p5", text: "Flow-to-stock conversion asks how much of an incremental resource flow translates into lasting assets, human capital or future choice. These are not interchangeable measures: financial net worth excludes many nonmarket benefits, while consumption can improve present welfare without producing an asset. A meaningful evaluation distinguishes after-tax cash flow, real purchasing power, recurring obligations, net worth and broader well-being instead of relying on a single headline salary."}
      ],
      extension: {id: "extension-1", text: "Consider a worker whose monthly income rises from $3,000 to $4,000 while expenditure rises from $2,500 to $3,300. The original monthly surplus is $500, and the new surplus is $700. The nominal income increase is $1,000, but the monthly surplus rises by only $200. This arithmetic does not establish whether the new spending is worthwhile; it merely identifies the destination of the extra cash flow. A permanent increase in fixed expenses also differs from a one-time purchase because it changes future commitments. Price changes, tax, debt servicing and changes in asset values require separate accounting in a fuller analysis.", extension: true},
      glossary: [
        ["nominal income","名义收入","p1"],
        ["real income","实际收入","p2"],
        ["consumption mix","消费结构","p2"],
        ["lifestyle inflation","生活方式膨胀","p3"],
        ["hedonic adaptation","享乐适应","p3"],
        ["net worth","净资产","p4"],
        ["stock-flow distinction","存量与流量的区别","p4"],
        ["human capital","人力资本","p5"]
      ]
    },
    {
      canonicalId: 31, sourceIds: [31,57], title: "The Price of Money", category: "Finance & Economics",
      framework: "Rate change → valuation → alternatives → financing → adaptation + expectations and context",
      coreIdea: "Lower rates can support asset prices through discounting, relative returns and financing, but outcomes also depend on economic context, expectations, supply constraints and accumulated leverage.",
      summaryZh: "利率变化通过四条渠道影响资产价格：折现率改变未来现金流现值；安全资产回报变化影响相对吸引力；融资成本改变借款、投资与杠杆决策；长期利率环境会使资产、债务和商业模式逐渐适应。降息可能伴随通胀缓和，也可能反映盈利和经济前景恶化，风险溢价亦可能变化。市场反应取决于与先前预期的差异，不能只看政策方向。供给弹性、抵押品—信用反馈与杠杆累积还会放大价格变化和逆转风险。Rate Transmission Map 需同时加入预期检查和背景检查。",
      lumen: [
        {id: "p1", text: "A central bank announces that interest rates will fall. The news seems encouraging: borrowing may become less expensive, and money left in a bank account may earn less interest. Yet at the end of the trading day, the stock market has fallen. A familiar economic rule appears to have broken."},
        {id: "p2", text: "Imagine receiving a hundred dollars a year from now. How much would that payment be worth today? If other reasonably safe opportunities offer a high return, receiving the money later is relatively less attractive. When those returns fall, the same future payment may become worth more today. Assets are often valued by some version of this comparison."},
        {id: "p3", text: "Interest rates also change the choices available to people. A household may be able to afford a larger mortgage, a business may find expansion less expensive, and an investor may reconsider the relative appeal of different assets. If many people want houses in a city where construction is slow, extra purchasing power may translate partly into higher prices rather than more homes."},
        {id: "p4", text: "But it matters why money has become cheaper. A rate cut after inflation has subsided need not carry the same meaning as a rate cut during a recession. In the second case, investors may worry less about borrowing costs than about the ability of companies to earn money at all. Much of the expected policy change may also have been reflected in prices before the announcement."},
        {id: "p5", text: "Over several years, households and businesses can build plans around the prevailing cost of money. Rising asset values may support more borrowing; borrowing may in turn support higher prices. When conditions reverse, those plans can become difficult to sustain. Understanding the price of money requires looking beyond today's rate to the economic circumstances and commitments it leaves behind."}
      ],
      umbra: [
        {id: "p1", text: "Interest-rate transmission operates through multiple channels: valuation, alternative returns, financing and longer-term adaptation. An observed rate change is not an isolated experiment, since policymakers often respond to economic conditions that also affect asset prices. Separating the policy's effect from the information conveyed by its announcement is essential for causal interpretation."},
        {id: "p2", text: "Present value discounts future cash flows to the present using a rate appropriate to their timing and risk. For an unchanged expected payment, a lower discount rate raises present value; cash flows further in the future are typically more sensitive to the same change in discount rates. Policy rates are not identical to all discount rates, however. Expected future interest rates, term and risk premiums, and cash-flow expectations may change simultaneously."},
        {id: "p3", text: "Changes in relatively safe yields alter the opportunity cost of holding risky assets and may induce a search for yield. The financing channel operates through borrowing conditions, investment feasibility and leverage. Where asset supply is relatively inelastic, additional financing capacity may raise prices rather than quantity. Higher asset prices can also increase collateral values, potentially expanding borrowing capacity and reinforcing demand."},
        {id: "p4", text: "The context check asks whether easing reflects improving inflation conditions, weakening demand, financial stress or another underlying development. Expected cash flows and risk premiums can deteriorate enough to offset the valuation effect of lower rates. The expectations check compares the actual policy decision and communicated outlook with prior expectations: an anticipated cut may already be discounted, while an unexpected change can convey new information."},
        {id: "p5", text: "Longer-term adaptation changes the system's exposure to future shocks. Borrowers may accumulate leverage, investors may hold assets sensitive to long-term rates, and businesses may adopt models dependent on inexpensive refinancing. A reversal in financing conditions can interact with collateral declines and tighter credit. The Rate Transmission Map therefore studies all four channels, then tests their relevance against context, expectations, supply elasticity and accumulated vulnerabilities."}
      ],
      extension: {id: "extension-1", text: "A simple one-period example isolates the valuation channel. If a certain payment of $100 is discounted at 5 percent, its present value is approximately $95.24; at 2 percent it is approximately $98.04. This calculation holds the payment fixed and ignores taxes, fees and other risks. Real assets involve uncertain cash flows and rates appropriate to their risks. The example demonstrates why a lower discount rate can raise value under stated assumptions, not why every rate cut must raise asset prices. Identifying a market reaction requires considering revisions in both the numerator (expected cash flows) and the denominator (required returns), together with financing constraints and what was already priced in.", extension: true},
      glossary: [
        ["interest-rate transmission","利率传导","p1"],
        ["present value","现值","p2"],
        ["discount rate","折现率","p2"],
        ["risk premium","风险溢价","p2"],
        ["search for yield","追逐收益","p3"],
        ["collateral","抵押品","p3"],
        ["prior expectations","先前预期","p4"],
        ["refinancing","再融资","p5"]
      ]
    }
  ]
};
