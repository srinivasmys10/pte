const items = [
  {
    id: "d-rl-46",
    type: "retell-lecture",
    topic: "Public-key cryptography and the key-distribution problem",
    audio: [
      {
        voice: "Samantha",
        text: "Whenever you buy something online, your browser uses a clever idea called public-key cryptography, and today I want to explain the problem it solved. Earlier encryption systems required both people to share the same secret key beforehand. That works if you can meet in person, but on an open network with millions of users it becomes impractical. Public-key cryptography replaces the single shared secret with a mathematically linked pair of keys. You can give one key to the whole world; it is called your public key. The other, your private key, you keep secret. A message encrypted with someone's public key can only be decrypted with their private key, so anyone can send you private information without ever having arranged a password with you. The security depends on one-way mathematical operations, such as multiplying large prime numbers, which is easy to do but extremely difficult to reverse. The same system also underpins digital signatures, which let you verify that a document really came from who it claims.",
      },
    ],
  },
  {
    id: "d-rl-47",
    type: "retell-lecture",
    topic: "Gift exchange and reciprocity in anthropology",
    audio: [
      {
        voice: "Daniel",
        text: "Economists often picture exchange as a simple transaction in which two people agree on a price. Anthropology shows that in many societies, exchange is guided by a different logic, and today I want to explain why the study of gifts matters. The core claim is that a gift is rarely a free, one-way transfer. Instead, giving creates obligations between people and helps build lasting social relationships. In many communities, ceremonial exchanges of food, ornaments or shell valuables between groups are carefully tracked. People remember who gave what, when, and what is still owed, and the exchange often continues over years. Three duties are generally involved: the duty to give, the duty to receive, and the duty to return something of comparable value. Refusing a gift can be as insulting as failing to repay one. This does not mean such societies have no markets or self-interest. It means that economic activity is embedded in kinship, status and ritual, so treating all exchange as purely material misses much of what people are actually doing.",
      },
    ],
  },
  {
    id: "d-rl-48",
    type: "retell-lecture",
    topic: "Altitude training for endurance athletes: benefits and conditions",
    audio: [
      {
        voice: "Karen",
        text: "Many endurance athletes spend weeks every year training at altitude, and today I want to examine the science behind this practice. The main claim is that altitude can improve endurance performance, but only when it is used carefully, because the body's adaptations are double-edged. At high altitude, the air contains less oxygen, so the body responds by stimulating the production of more red blood cells, which carry oxygen to the muscles. This can raise aerobic capacity when the athlete returns to sea level. The complication is that the reduced oxygen also makes hard training much harder, so athletes can quickly lose fitness if they try to complete their normal sessions as well as adapting to the altitude. For this reason, many use a strategy called living high and training low, sleeping at altitude but performing intense sessions lower down or at simulated sea level. Responses also vary greatly between individuals, and the benefits fade after a few weeks, so timing matters.",
      },
    ],
  },
  {
    id: "d-rl-49",
    type: "retell-lecture",
    topic: "Why economists favour pricing carbon emissions, and the design trade-offs",
    audio: [
      {
        voice: "Samantha",
        text: "Today I want to explain why most economists, across the political spectrum, support putting a price on carbon emissions. The central argument is one of cost-effectiveness. To reduce emissions, society must choose among thousands of possible changes, from insulating buildings and switching to electric vehicles to redesigning industrial processes. A regulator cannot easily know which of these options is cheapest. If emissions carry a price, however, every firm and household has a reason to look for savings, and the reductions that cost least will tend to happen first. There are two main designs. A carbon tax sets a fixed price per tonne of emissions, which gives businesses certainty about costs. A cap-and-trade system instead sets a limit on total emissions and allows companies to buy and sell permits, which gives certainty about the environmental outcome. Both have weaknesses. A tax may be politically unpopular and does not guarantee a particular reduction, while permit prices can swing sharply. How the revenue is used, and whether poorer households are protected, strongly influences public support.",
      },
    ],
  },
  {
    id: "d-rl-50",
    type: "retell-lecture",
    topic: "Affordances in product design: why user error is often a design flaw",
    audio: [
      {
        voice: "Daniel",
        text: "In product design, we often blame users when they press the wrong button or pull a door that should be pushed. Today I want to argue that such mistakes are usually failures of design, not failures of intelligence. The central concept is the affordance: a feature of an object that suggests how it can be used. A well-shaped handle invites you to pull, while a flat metal plate invites you to push, and a knob is easier to turn than a smooth surface. Good designers also use natural mapping, arranging controls so their layout matches what they control. On a cooker, for example, placing the knobs in the same pattern as the four burners makes the correct choice obvious. Equally important is feedback. When you press something, a clear click, light or change in sound confirms that the action worked. Objects designed with these principles need fewer instructions, cause fewer accidents and feel more satisfying to use. When people repeatedly make the same mistake, the lesson is usually to redesign the object.",
      },
    ],
  },
];
export default items;
