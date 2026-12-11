var LOCAL_TESTS = [];

function renderTestsView(firebaseTests, userScores) {
  var list = (firebaseTests && firebaseTests.length) ? firebaseTests : LOCAL_TESTS;
  var sc = userScores || {};

  if (!list.length) {
    return (
      '<h1>My Tests</h1>' +
      '<div class="card">' +
        '<div class="empty">' +
          '<b>No tests scheduled yet</b>' +
          '<p style="margin:6px 0 0;font-size:14px">Your upcoming tests and results will appear here.</p>' +
        '</div>' +
      '</div>'
    );
  }

  return (
    '<h1>My Tests</h1>' +
    '<div class="card">' +
      list.map(function (t) {
        var s = sc[t.id];
        return (
          '<div class="ts">' +
            '<div style="flex:1">' +
              '<b>' + E(t.title) + '</b>' +
              '<div style="font-size:13px;color:var(--mute)">' + E(t.subject) + ' · ' + E(t.date) + '</div>' +
            '</div>' +
            '<span class="tag' + (s ? '' : ' up') + '">' + (s ? 'Completed' : 'Upcoming') + '</span>' +
            (s ? '<div class="sc">' + E(s) + '</div>' : '') +
          '</div>'
        );
      }).join('') +
    '</div>'
  );
}
