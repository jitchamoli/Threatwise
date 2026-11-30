export const phoneGameTitle = 'Where’s My Phone?';

export interface PhoneChoice {
  id: string;
  label: string;
  outcome: string;
  erasesPhone?: true;
}

interface PhoneScene {
  id: string;
  title: string;
  situation: string;
  bestChoice: string;
  choices: readonly PhoneChoice[];
}

export const phoneScenes: readonly PhoneScene[] = [
  {
    id: 'cafe',
    title: 'An empty pocket',
    situation: 'You walk out of a café and reach for your phone. Your pocket is empty. You remember using it at the table.',
    bestChoice: 'check-cafe',
    choices: [
      { id: 'wait', label: 'Wait to see if it turns up', outcome: 'Waiting gives you no new information. The café is a good first place to check while the visit is fresh.' },
      { id: 'check-cafe', label: 'Ask the café to check the table', outcome: 'The staff check your table and take a description. You can also ask a friend to call your phone while staff are looking.' },
      { id: 'publish-details', label: 'Post my phone number in a public group', outcome: 'That shares your number with strangers. Contact the café directly and describe the phone or its case instead.' },
    ],
  },
  {
    id: 'lock',
    title: 'The café hasn’t found it yet',
    situation: 'You open your phone’s official lost-device service on your laptop. The phone is online, and there’s still a chance the café will find it.',
    bestChoice: 'mark-lost',
    choices: [
      { id: 'mark-lost', label: 'Mark the phone as lost', outcome: 'The phone locks remotely, protecting what’s on it while you keep looking.' },
      { id: 'erase', label: 'Erase the phone now', outcome: 'In this story, the erase goes through. It clears the phone’s data, so getting files back depends on a backup. Locking it first would have protected it while you looked.', erasesPhone: true },
      { id: 'leave-it', label: 'Leave the phone as it is', outcome: 'You miss a chance to protect the phone while it’s online. Marking it as lost adds a safeguard while you keep looking.' },
    ],
  },
  {
    id: 'message',
    title: 'Someone says they found it',
    situation: 'A message from an unknown sender says they have your phone. They ask for the code you use to unlock the screen as proof it’s yours.',
    bestChoice: 'verify',
    choices: [
      { id: 'send-code', label: 'Send my screen unlock code', outcome: 'You’ve given a stranger a code that protects your phone. If this happens in real life, treat the code as exposed and use a trusted device to review your account security.' },
      { id: 'offer-email', label: 'Give them my account email instead', outcome: 'They still haven’t shown they have your phone. Check with the café directly before sharing any account details.' },
      { id: 'verify', label: 'Keep the code private and contact the café', outcome: 'You keep your unlock code private and confirm any real update through a number you already trust.' },
    ],
  },
  {
    id: 'accounts',
    title: 'Look after your number and accounts',
    situation: 'The café still hasn’t found the phone, and you use its mobile number for sign-in codes. You’re back on your own laptop.',
    bestChoice: 'contact-provider',
    choices: [
      { id: 'wait-for-news', label: 'Wait for the café to call', outcome: 'You can keep looking and take protective steps now. Contact your phone company and check important accounts from your laptop.' },
      { id: 'contact-provider', label: 'Contact my phone company and review my accounts', outcome: 'Ask your phone company how to protect or temporarily suspend your line. Review important accounts from your laptop for activity you don’t recognize.' },
      { id: 'share-codes', label: 'Ask a stranger to forward any sign-in codes', outcome: 'A sign-in code can let someone into an account. Use the account’s official recovery options from your own device.' },
    ],
  },
  {
    id: 'recovery',
    title: 'Your phone turns up',
    situation: 'The café finds your phone behind a bench and returns it at the counter. You confirm it’s yours by describing the case.',
    bestChoice: 'set-up-protection',
    choices: [
      { id: 'set-up-protection', label: 'Check the phone and set up a backup', outcome: 'Check for unfamiliar activity, turn off lost mode if you used it, and make sure a screen lock and backups are set up for next time.' },
      { id: 'remove-lock', label: 'Turn off my screen lock', outcome: 'A screen lock helps protect your phone if it goes missing again. You can keep it on and still use your phone normally.' },
      { id: 'skip-check', label: 'Carry on without checking anything', outcome: 'A quick check can catch unfamiliar activity. It’s also a good time to see whether your photos and other important data are backed up.' },
    ],
  },
];

const erasedRecovery: PhoneScene = {
  id: 'recovery',
  title: 'Your erased phone turns up',
  situation: 'The café finds your phone behind a bench and returns it. Because the erase went through, the screen opens to setup. You have a recent backup.',
  bestChoice: 'restore-backup',
  choices: [
    { id: 'ignore-backup', label: 'Set it up from scratch', outcome: 'Starting fresh gets the phone working, but your backup is the way to get saved photos and settings back.' },
    { id: 'restore-backup', label: 'Restore my backup during setup', outcome: 'You can get back the data saved in the backup. Anything stored only on the phone after that backup was erased.' },
    { id: 'send-password', label: 'Send my account password to someone who offers help', outcome: 'Keep your password private and restore through the phone’s own setup screens or get help from official support.' },
  ],
};

export function getPhoneScene(index: number, phoneErased: boolean): PhoneScene {
  const scene = phoneScenes[index];
  return phoneErased && scene.id === 'recovery' ? erasedRecovery : scene;
}
