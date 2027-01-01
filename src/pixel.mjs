const pixelMaps=[
`       #######
     ##bbbbbba##
    #bbbbbbbbbaa#
   #abbbbbbbbbbaa#
   #abbbaaabbaaaa#
  #aaaaapppappaaa#
  #aaapppppppppaa#
  #aappp#pppp#ppa#
   #pppp#pppp#ppa#
   #ppprpppppprp#
    ##ppppppppp#
      ###sspp##
   ###O##ooo##o#
  #zz#O#OOOOO#o# ####
  #zz#O#oooYo#o##wwww#
  #zz#OO#oooo#op#zzzz#
  #zZ#OOp#ooo#p#www#
   ###pp#OOOO## ###
     ####uuuuu#
      #uuuu#uu#
      #uuu###uu#
     #hhh#  #hhh#
     #wwww# #wwww#
      ####   ####`,
`         ###
        #vvv#
        #vVv#
         ###
          #
      #########
    ##wwwwwwwww##
   #wWwwwwwwwwwWw#
   #w###########w#
  ##w#jjjjjjjjj#w##
 #v#w#jjmjjjjmj#w#v#
 #V#w#jjmjjjjmj#w#V#
  ##W#jjjjmmmjj#W##
   #WW#########WW#
    ##wwwwwwwww##
     ###########
    #v#wWwwwW#v#
   #vV#wwvvvw#Vv#
   #ww#Wwvvvw#ww#
    ###Wwwwww####
      ##VVVVV##
      #ww# #ww#
     #vvv# #vvv#
     #www# #www#
      ###   ###`,
`    ##          ##
   #gg##      ##gg#
   #gygg######ggy#
   #gygggggggggyg#
   #ggggGGGGggggg#
  #gggGGGGGGGGGggg#
  #gg###########gg#
  #g#wwwwwwwwwww#g#
  #g#www#wwww#ww#g#
  #G#www#wwww#ww#G#
  #G#wwrrw##wrrw#G#
   #G#wwwwwwwww#G#
    #GG########G#
     ###gggggg##
    #gg#ygggg#gg#
    #gg#gyggg#gg#
   #Gg##ggygg#Gg#  ##
   #ww#yyyyyg#ww# #gg#
    ###yYyyyg### #gg#
      #yyyyygG###gG#
      #ggg#ggg#####
      #gg# #gg#
     #www# #www#
     ##### #####`]
const paletteLife={'#':'#212131',a:'#302736',b:'#594043',p:'#ffdbb3',s:'#e99672',r:'#ff9082',o:'#ff6847',O:'#d74438',w:'#fffefa',W:'#cdcfef',h:'#e85542',u:'#4e668a',z:'#a45634',Z:'#743c34',v:'#b095ff',V:'#7952d4',j:'#252643',m:'#82e7fc',g:'#64daac',G:'#1d9b7b',y:'#ffc55c',Y:'#f39535'}
function sprite(i){
 let path={}
 pixelMaps[i].split('\n').forEach((r,y)=>[...r].forEach((p,x)=>{if(p!==' ')path[p]=(path[p]||'')+'M'+x+' '+y+'h1v1h-1z'}))
 return '<svg class="sprite" aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 22 25">'+Object.entries(path).map(([p,d])=>'<path fill="'+paletteLife[p]+'" d="'+d+'"/>').join('')+'</svg>'
}
const iconLife={edit:'M12 20H4V12L15 2L22 9L12 20 M12 5L19 12 M4 13L11 20',settings:'M3 7H6M10 7H21M3 17H14M18 17H21 M6 4H10V10H6Z M14 14H18V20H14Z',play:'M6 4L20 12L6 20Z',pause:'M7 5V19M17 5V19',replay:'M3 5V11H9 M3 11A9 9 0 1 1 5 18',close:'M5 5L19 19M5 19L19 5',bill:'M5 3H19V21L15 18L12 21L9 18L5 21Z M9 8H15M9 12H15',info:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 11V16M12 7V7.5',calendar:'M4 5H20V21H4ZM4 10H20 M8 3V7M16 3V7',share:'M9 9L16 5M9 15L16 19M8 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',clock:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6V12L16 14',camera:'M3 7H7L9 4H15L17 7H21V20H3Z M16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',plus:'M12 5V19M5 12H19',check:'M4 12L10 18L20 6'}
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="ico" stroke="currentColor" stroke-width="'+(k==='pause'?4:1.9)+'" stroke-linecap="round" stroke-linejoin="round" fill="'+(k==='play'?'currentColor':'none')+'"><path d="'+iconLife[k]+'"/></svg>'
