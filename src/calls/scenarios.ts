export const callGameTitle = 'Pause the Call';

export type CallDecision = 'continue' | 'verify';

export interface CallScenario {
  id: string;
  title: string;
  caller: string;
  context: string;
  opening: string;
  question: string;
  followUp: string;
  continueLabel: string;
  bestChoice: CallDecision;
  feedback: Record<CallDecision, string>;
}

export const callScenarios: readonly CallScenario[] = [
  {
    id: 'bank',
    title: 'An unexpected bank call',
    caller: 'Caller · Bank support',
    context: 'You haven’t contacted the bank or tried to sign in. Your phone just received a bank sign-in code.',
    opening: 'The caller says there’s a problem with your account and asks you to read the sign-in code aloud.',
    question: 'Can I contact the bank through my app?',
    followUp: 'The caller insists you handle it on this call.',
    continueLabel: 'Stay on the call and read the code',
    bestChoice: 'verify',
    feedback: {
      continue: 'The code is for signing in. Giving it to the caller can let them into your account. End the call and contact your bank through its app or the number on your card.',
      verify: 'You keep the code private and check the claim through your bank’s app or the number on your card.',
    },
  },
  {
    id: 'help-desk',
    title: 'A call from “IT”',
    caller: 'Caller · Help desk',
    context: 'Your computer is working, and you haven’t asked the help desk for support.',
    opening: 'The caller says your computer has a problem and asks for permission to control it.',
    question: 'Can I confirm this with the help desk?',
    followUp: 'The caller keeps asking for access before you can check.',
    continueLabel: 'Stay on the call and give access',
    bestChoice: 'verify',
    feedback: {
      continue: 'Giving control can expose files and accounts. End the call and use the help desk contact in your workplace directory.',
      verify: 'You keep control of your computer and ask the help desk through your workplace directory whether it contacted you.',
    },
  },
  {
    id: 'family',
    title: 'A familiar voice asks for money',
    caller: 'Sounds like your cousin',
    context: 'The call comes from an unfamiliar number. Your family agreed on a private code word for unexpected requests for money.',
    opening: 'A voice that sounds like your cousin says there’s an emergency and asks you to send money right away.',
    question: 'What’s our family code word?',
    followUp: 'The caller can’t give the code word and keeps asking you to send money.',
    continueLabel: 'Send the money because the voice sounds familiar',
    bestChoice: 'verify',
    feedback: {
      continue: 'AI can imitate a familiar voice. Keep your family code word private, end the call, and check with your cousin using a saved number before sending money.',
      verify: 'A family code word agreed on in advance adds a check against voice cloning. Keep it private and call your cousin on a saved number, or confirm the story with another relative, before sending money.',
    },
  },
  {
    id: 'refund',
    title: 'A refund you didn’t request',
    caller: 'Caller · Store support',
    context: 'You recently bought something from the store. You haven’t requested a refund.',
    opening: 'The caller says you’re owed a refund and asks for payment details.',
    question: 'Can I check the refund on my order page?',
    followUp: 'The caller says the refund can only be handled on this call.',
    continueLabel: 'Stay on the call and share payment details',
    bestChoice: 'verify',
    feedback: {
      continue: 'Your order may be real while the call is unverified. Keep payment details private and check your order through the store’s app or website.',
      verify: 'You check your order through the store’s app or website and use its official support channel if you need help.',
    },
  },
  {
    id: 'shop',
    title: 'A pickup update',
    caller: 'Caller · Bookshop',
    context: 'You asked a shop to call when the book you reserved was ready for pickup.',
    opening: 'The caller confirms the book you reserved is ready and tells you when you can collect it.',
    question: 'Can I pay when I collect the book?',
    followUp: 'The caller confirms you can pay at the shop.',
    continueLabel: 'Continue and confirm the pickup time',
    bestChoice: 'continue',
    feedback: {
      continue: 'The call matches the callback you asked for. You can confirm pickup without sharing payment details.',
      verify: 'Calling back is fine if you feel unsure. Here, the callback is expected and only covers pickup, so continuing is reasonable.',
    },
  },
];

export function getCallFeedback(call: CallScenario, decision: CallDecision) {
  return {
    recommended: decision === call.bestChoice,
    explanation: call.feedback[decision],
  };
}
