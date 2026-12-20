// type: l = local file in media/, d = Google Drive preview (owner has disabled downloads for these files)
var D=function(id){return {drive:id,poster:'https://drive.google.com/thumbnail?id='+id+'&sz=w800'}};
var L=function(n){return {src:'media/video/'+n+'.mp4',poster:'media/thumb/'+n+'.jpg'}};
function P(cat,label,title,asset,o){return Object.assign({cat:cat,label:label,title:title,v:false},asset,o||{})}
var CATS=[['all','All'],['re','Real Estate'],['saas','SaaS Animation'],['talk','Talking Head'],['ads','Social Ads'],['reels','Instagram Reels'],['mg','Motion Graphics'],['yt','YouTube & Long-form'],['edu','Educational']];
var FEATURED=P('mg','Showreel','Motion Design Reel',D('1t3mywwFzUpYgQs-yErUaSOZRHl8DqfFV'));
var PROJECTS=[
 P('ads','Facebook Ad','Facebook Ad Campaign',D('18Kk6pt7l8IwtARHsjQviaXkU7Z4716vo')),
 P('ads','Social Media Ad','Brand Ad — 4K Vertical',L('th_durex'),{v:1}),
 P('re','Real Estate Video','Elite Residence',L('re_elite')),
 P('re','Real Estate Video','Yas Island',L('re_yas')),
 P('re','Real Estate Video','Grand Signature',L('re_grand')),
 P('re','Real Estate Video','La Riviera',L('re_lariviera')),
 P('re','Real Estate Video','Burj Views Tower',L('re_burj')),
 P('re','Real Estate Video','Azizi Riviera',L('re_azizi')),
 P('re','Real Estate Video','Emerald Residence',L('re_bemerald')),
 P('re','Real Estate Video','Signature Living',L('re_signature')),
 P('saas','SaaS Explainer','AI Receptionist',L('saas_receptionist'),{v:1}),
 P('saas','SaaS Explainer','Calls & Bookings',L('saas_onjob'),{v:1}),
 P('saas','SaaS Explainer','Reputation & Reviews',L('saas_reviews'),{v:1}),
 P('saas','SaaS Explainer','SaaS Animation 04',D('1PntCVyJcqA0GsyLew7aHnmODHXLAUnJY')),
 P('saas','SaaS Explainer','SaaS Animation 05',D('1lXRiIRLpZw8bB-GGyiRcnGYSJa8Qg0ou')),
 P('saas','SaaS Explainer','SaaS Animation 06',D('1quPYlAusjqDSuF_a2IM1LnSpsayssYr4')),
 P('talk','Talking Head','Talking Head Edit 01',L('th_aididnt'),{v:1}),
 P('talk','Talking Head','Talking Head Edit 02',L('th_clients'),{v:1}),
 P('talk','Talking Head','Talking Head Edit 03',L('th_danmartell'),{v:1}),
 P('talk','Talking Head','Talking Head Edit 04',L('th_dayinlife'),{v:1}),
 P('talk','Talking Head','Talking Head Edit 05',L('th_barely'),{v:1}),
 P('talk','Talking Head','Talking Head Edit 06',L('th_desk'),{v:1}),
 P('reels','Instagram Reels','Fast Transitions · Reel 1',L('tr_reel5'),{v:1}),
 P('reels','Instagram Reels','Fast Transitions · Reel 2',L('tr_reel4'),{v:1}),
 P('reels','Instagram Reels','Sample Reel',L('th_sample'),{v:1}),
 P('mg','Motion Graphics','Motion Graphics Piece 01',D('1YMYQhT-UDz6534gBchJJcKjD4AvfIBhZ')),
 P('mg','Motion Graphics','Motion Graphics Piece 02',D('1znNqnVYZ3sB1SjDlU4NQhj0NRiedbxjT')),
 P('mg','Motion Graphics · Documentary','Map Animation',L('doc_map')),
 P('mg','Animation','Animated Explainer 01',L('doc_comp1')),
 P('mg','Animation','Animated Explainer 02',L('doc_comp2'),{v:1}),
 P('yt','YouTube Video','Lead Generation with AI',L('lf_claude')),
 P('yt','YouTube Video','Building a Lead List',L('lf_leadlist')),
 P('edu','Educational Video','Altitudes of a Triangle',L('edu_triangles'))
];
