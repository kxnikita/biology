/* Aerobic and anaerobic respiration: the list of stages, in order.
   The shared script builds the header, the pathway on the left and the Back/Next buttons from this. */
window.MODULE = {
  id: 'lo3-respiration',
  root: '../../',
  title: 'Aerobic and anaerobic respiration',
  railTitle: 'Follow the glucose',
  credit: 'Written for NCUK International Foundation Year Biology (IFYBI004), Learning Outcome 3. Drafted by Nikita K. This is a study aid, not an official NCUK resource.',
  pages: [
    { id: 'start',      file: 'index.html',                    title: 'Start here',                where: 'Four questions to carry with you' },
    { id: 'big',        file: 'big-picture.html',              title: 'The big picture',           where: 'Whole cell' },
    { id: 'glycolysis', file: 'glycolysis.html',               title: 'Glycolysis',                where: 'Cytosol' },
    { id: 'link',       file: 'link-reaction.html',            title: 'Link reaction',             where: 'Matrix of the mitochondrion' },
    { id: 'krebs',      file: 'krebs-cycle.html',              title: 'Krebs cycle',               where: 'Matrix of the mitochondrion' },
    { id: 'etc',        file: 'electron-transport-chain.html', title: 'Electron transport chain',  where: 'Cristae (inner membrane)' },
    { id: 'anaerobic',  file: 'anaerobic.html',                title: 'Without oxygen',            where: 'Cytosol only' },
    { id: 'measure',    file: 'respirometer.html',             title: 'Measuring respiration',     where: 'The respirometer' },
    { id: 'connect',    file: 'connect.html',                  title: 'Putting it together',       where: 'Whole pathway and exam practice' }
  ]
};
