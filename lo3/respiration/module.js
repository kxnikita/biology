/* Aerobic and anaerobic respiration: the list of pages, in order.
   The shared script builds the header, the pathway on the left and the Back/Next buttons from this.
   "group" starts a new heading in the menu. */
window.MODULE = {
  id: 'lo3-respiration',
  root: '../../',
  title: 'Aerobic and anaerobic respiration',
  railTitle: 'Follow the glucose',
  credit: 'Written for NCUK International Foundation Year Biology (IFYBI004), Learning Outcome 3. Drafted by Nikita K. This is a study aid, not an official NCUK resource.',
  pages: [
    { id: 'start',      file: 'index.html',                    title: 'Start here',                where: 'Four questions to carry with you' },
    { id: 'energy',     file: 'why-energy.html',               title: 'Why cells need energy',     where: 'Energy, food and ATP', group: '1. Why respiration happens' },
    { id: 'twoways',    file: 'two-ways.html',                 title: 'With oxygen and without',   where: 'Aerobic and anaerobic, from the outside' },
    { id: 'big',        file: 'big-picture.html',              title: 'Four stages, three places', where: 'Whole cell', group: '2. Where it happens, and the words' },
    { id: 'vocab',      file: 'vocabulary.html',               title: 'The chemistry words',       where: 'Four reactions and two carriers' },
    { id: 'glycolysis', file: 'glycolysis.html',               title: 'Glycolysis',                where: 'Cytosol', group: '3. How it happens' },
    { id: 'link',       file: 'link-reaction.html',            title: 'Link reaction',             where: 'Matrix of the mitochondrion' },
    { id: 'krebs',      file: 'krebs-cycle.html',              title: 'Krebs cycle',               where: 'Matrix of the mitochondrion' },
    { id: 'etc',        file: 'electron-transport-chain.html', title: 'Electron transport chain',  where: 'Cristae (inner membrane)' },
    { id: 'anaerobic',  file: 'anaerobic.html',                title: 'Without oxygen',            where: 'Cytosol only', group: '4. When conditions change' },
    { id: 'measure',    file: 'respirometer.html',             title: 'Measuring respiration',     where: 'The respirometer', group: '5. Apply it' },
    { id: 'connect',    file: 'connect.html',                  title: 'Putting it together',       where: 'Whole pathway and exam practice' }
  ]
};
