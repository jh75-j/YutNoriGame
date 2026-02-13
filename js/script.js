$(function(){
  $('.players').find('span').draggable({stack:'span'});
  // .randombox -- display:none <--> flex ||  .randombox>img src=>  "./img/p1-0?.svg"  ? (1~5)

  $('.players span').droppable({
    tolerance:'intersect',
    drop: function(event, ui){
      let droppedPiece = ui.draggable; // 드래그 된 span
      let targetPiece = $(this);       // 드롭된 위치의 span
      let droppedTeam = droppedPiece.parent().hasClass('blue') ? 'blue':'red';  // 드래그 된 span 부모 판정
      let targetTeam = targetPiece.parent().hasClass('blue') ? 'blue':'red';  // 드롭된 위치의 span 부모 판정
      if( droppedTeam !== targetTeam ){
        targetPiece.css({
          left:'0px',
          top:'0px'
        });
        alert(droppedTeam+'팀이 '+targetTeam+'팀 말을 잡았습니다.');
      }
    }
  });
  function randomImg(){
    let num = Math.floor(Math.random()*5) + 1; // 1~5 랜덤
    let imgsrc = `./img/p1-0${num}.svg`;
    $('.randombox').find('img').attr('src', imgsrc );
    $('.randombox').css('display','flex');
    $('.randombox').delay(2000).fadeOut(150);
  }
  $('.btn').on('click', function(){
    $('.randombox').hide();
    setTimeout( randomImg, 1500 );
  });
  $('.resetbtn').on('click', function(){
    window.location.reload();
  });
});