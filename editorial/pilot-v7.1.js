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
    }
  ]
};
