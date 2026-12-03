const THEMES = [
  {
    id: 'night',
    title: 'Ночь',
    thumb: thumbSvg('#1b1f3b', '#5a3e8c', 'Ночь'),   // функцию можно использовать
    snippets: [
      { label: 'Заголовок', code: '[layer x=3.3 y=0.3 w=31.1 h=3.94 z=1 r=0 color=#ffffff borderw=4 borderc=#ff0000][/layer]
[layer x=6.3 y=0.5 w=25.41 h=3.56 z=2 r=0 color=#ffffff size=16 font=Gabriola][size=20][i][b]И[/b][/i][/size] МЯ [ID]
[/layer]
[layer x=36.98 y=0.3 w=59.3 h=3.94 z=3 r=0 color=#ffffff borderw=4 borderc=#ff0000][/layer]
[layer x=38.96 y=0.5 w=55.16 h=3.56 z=4 r=0][img]https://i.pinimg.com/736x/41/f5/bc/41f5bc83c709a72d89e5808eed4ece3e.jpg[/img][/layer]
[layer x=31.71 y=3.45 w=33.11 h=0.46 z=5 r=0 color=#ffffff bgrf=#00000090 borderw=4 borderc=#ff0000][/layer]
[layer x=41.01 y=3.57 w=12.49 h=0.22 z=6 r=0 color=#ffffff size=14 font=Gabriola][i][b]И[/b]МЯ [ID][/i][/layer]
[layer x=61.16 y=4.53 w=35.13 h=2.54 z=7 r=0 color=#ffffff borderw=4 borderc=#ff0000][/layer]
[layer x=3.3 y=4.53 w=54.92 h=2.54 z=8 r=0 color=#ffffff borderw=4 borderc=#ff0000][/layer]
[layer x=5.35 y=4.79 w=50.06 h=2.02 z=9 r=0 color=#ffffff size=16 font=Gabriola][size=20][i][b]И[/b][/i][/size] МЯ [ID]
[/layer]
[layer x=63.84 y=4.79 w=30.27 h=2.28 z=10 r=0 color=#ffffff size=16 font=Gabriola][size=20][i][b]И[/b][/i][/size] МЯ [ID]
[/layer]' },
      { label: 'Блок', code: `[canvas]
многострочный код
без экранирования[/canvas]` },   // обратные кавычки — переносы строк как есть
    ],
  },
];
