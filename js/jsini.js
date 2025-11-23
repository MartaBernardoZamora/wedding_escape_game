const imagePaths = [
'image/bric.jpg', 'image/gizmo.jpg', 'image/stripe.jpg', 'image/inter.png', 'image/puerta.jpg', 'image/m.jpg', 'image/o.jpg', 'image/g.jpg', 'image/w.jpg', 'image/a.jpg', 'image/i.jpg',  
'image/caza.jpg', 'image/trampa1.jpg', 'image/trampa2.jpg', 'image/trampa3.png', 'image/logogb.png', 'image/rayo.png',
'image/conan.jpg', 'image/willow.jpg', 'image/halcon.jpg', 'image/inmortales.jpg', 'image/star1.jpg', 'image/guerrero.jpg', 'image/brave.jpg', 'image/caballero.jpg', 'image/zorro.jpg',
'image/panel.jpg',
'image/smith.jpg', 'image/tanque.jpg', 'image/trinity.jpg', 'image/neo.jpg', 'image/morfeo.jpg', 'image/switch.jpg',
'image/goonies0.jpg', 'image/goonies1.jpg', 'image/goonies2.jpg', 'image/goonies3.jpg', 'image/goonies4.jpg', 'image/roca1.png', 'image/roca2.png', 'image/roca3.png', 'image/willy.png', 'image/indexb.jpg','image/polarsup.png','image/polarinf.png'];
var f;
var h;
var k;
var prueba=0;
const images = [];
var imagesLoaded = 0;
var pistas=0;
var subpistas=0;
var segundopistas=0;
var zoom=1;
function loadImages(){
	for (var i = 0; i < imagePaths.length; i++) {
		const image = new Image();
		image.src = imagePaths[i];
		image.onload = function() {
			imagesLoaded++;
		}
		images.push(image);
	}
	f=setInterval(esta, 50)
	function esta(){
		if (imagesLoaded === imagePaths.length) {
			clearInterval(f);
			f=null;
			$('#boton0').text('Continuar');
			$('#boton0').prop('disabled',false);
		}
	}
}
function zoomout(){
	var viewport = document.querySelector('meta[name="viewport"]');
	viewport.content = 'user-scalable=no,  width=device-width';
	setTimeout(function(){viewport.content = 'initial-scale=1, width=device-width'}, 200);
}
function zoomerror(){
	if(window.visualViewport.scale > 1 && /iPhone/.test(navigator.userAgent)==true && zoom!=window.visualViewport.scale){
       zoom=window.visualViewport.scale;
       alert('Juegas en Iphone, recuerda quitar el zoom para poder marcar en el dibujo');
	}
}
function orientacion(){
	zoomout();
	setTimeout(function(){
		$('.prin').height('100svh');
		$('.prin').width('100vw');
		if(window.outerHeight<window.outerWidth){
			$('#vertical').addClass('none').removeClass('flex');
			$('#horizontal').removeClass('none').addClass('flex');
		}
		else{
			$('#vertical').removeClass('none').addClass('flex');
			$('#horizontal').addClass('none').removeClass('flex');
			$('#respuesta').removeClass('none').addClass('flex');
			$('#wrong').removeClass('none');
			setTimeout(function() {
				$('#crono').height($('#reloj').height());
				$('#juego').height($('.prin').height()-$('#crono').height()-$('#respuesta').height());
				$('#juego').css({'margin-top': $('#crono').height()});
				$('#respuesta').css({'margin-top': $('#juego').height()+$('#crono').height()});
				$('#con').css({'margin-top': $('#juego').height()+$('#crono').height()});
				$('#wrong').addClass('none');
				if(prueba==0){
					$('#respuesta').addClass('none').removeClass('flex');
					$('#con').addClass('flex').removeClass('none');
				}
			}, 100);
		}
		setTimeout(function() {
			$('#load').addClass('none');
			loadImages();
		}, 500);
	},200);
}
$( window ).on( 'orientationchange', function( event ) {
	setTimeout(orientacion,100);
});
$('#resp').click(function(){
	$('#resp').prop('readonly', false);
});
window.onbeforeunload=function(){
	return '¿Seguro que quieres salir? El temporizador se reanudará';
};
//crono
function temporizador(){
	visor=document.getElementById('reloj');
	ini=new Date();
	elcrono=setInterval(tiempo,1000);
}
function tiempo(){ 
	actual=new Date();
	ini.setTime(ini);
	cro=actual-ini; 
	cr=new Date();
	cr.setTime(cro);
	sg=cr.getSeconds();
	mn=cr.getMinutes();
	ho=cr.getHours()-1;
	if (sg<10) {sg='0'+sg;} 
	if (mn<10) {mn='0'+mn;}		 
	visor.innerHTML=ho+':'+mn+':'+sg; 
}
//pistas
function alertpistas(){
	var mensaje;
	if(subpistas==0){
		mensaje="¿Queréis una pista?";
	}
	else{
		var preg="¿Queréis otra pista?";
		if(prueba==1){
			pista1='1. Tenéis que decidir cuál es el siguiente paso de Gizmo evitando a Stripe. Memorizarlo.';
			pista2='2. El camino empieza por 1 a la derecha, 2 abajo, 4 a la derecha, 2 abajo, 3 izquierda. Seguid hasta la puerta para ver la clave.';
			pista3='3. El camino sigue por 2 abajo, 2 derecha, 1 abajo, 3 derecha, 1 abajo y 2 derecha. La clave es el nombre de especie de Gizmo.';
		}
		else if(prueba==2){
			pista1='1. Fijaos en la historia del T-800. Falta algo.';
			pista2='2. Quedaos con las letras que faltan. La clave se repite varias veces.';
			pista3='3. La palabra clave es el apellido de la familia protagonista.';
		}
		else if(prueba==3){
			if(segundopistas==0){
				pista1='1. Hay un total de 7 entes que cazar, encontradlos a todos para continuar.';
				pista2='2. Dos de los más complicados de ver están tras el cartel de "La Bella y la Bestia" y tras el cartel amarillo del edificio de la izquierda. En la parte baja de este edificio hay otro.';
				pista3='3. El resto están tras el cartel de "JVC", sobre las cabezas de los protagonistas y otros dos en la zona de cielo entre edificios.';
			}
			else{
				pista1='1. Abrid y cerrad la trampa clicando en ella, fijaos en que algo cambia.';
				pista2='2. En cada ente cazado hay un color que destaca, tened en cuenta la boina y el pañuelo azul.';
				pista3='3. La clave de cuatro números sale de la secuencia: azul, rojo, verde, blanco.';
			}
		}
		else if(prueba==4){
			pista1='1. Está en todos los carteles, en muchos de ellos de forma muy clara.';
			pista2='2. Se trata de un arma, generalmente de metal, pero también en otros materiales como madera o luz.';
			pista3='3. En el cartel de "El primer caballero" separa a los personajes y refleja a Ginebra.';
		}
		else if(prueba==5){
			pista1='1. La clave es el número que forman las cifras que faltan en el panel.';
			pista2='2. Un año tiene, por lo general, 365 días. Del 1 de enero al 1 de junio hay 151 días en un año no bisiesto.';
			pista3='3. Kinos y Marta comenzaron a salir el 14 de junio de 2020.'
		}
		else if(prueba==6){
			pista1='1. Cuando tocais un personaje, se cambian los de su alrededor.';
			pista2='2. Este juego se puede hacer en pocos pasos, apenas cuatro, para que aparezca la respuesta.';
			pista3='3. La palabra clave es un personaje que guía a Neo con sus predicciones y acertijos.';
		}
		else if(prueba==7){			
			pista1='1. Estamos jugando al conocido juego de SIMON.';
			pista2='2. La secuencia tiene 8 teclas, las tres últimas son: rojo, amarillo, azul.';
			pista3='3. La respuesta es el nombre, solo el nombre, del pirata de "Los Gonnies".';
		}
		else if(prueba==8){			
			if(segundopistas==0){
				pista1='1. Si no habéis abierto el sobre, abridlo, contiene la información que necesitáis.';
				pista2='2. Hay muchos datos interesantes de cada película de la saga, la fecha de lanzamiento es uno de ellos.';
				pista3='3. La clave, de cuatro dígitos, son los episodios estrenados antes del año 2000, empezando por el más antiguo.';
			}
			else{
				pista1='1. Seguis necesitando la clave 4561 en algún sitio, recordad el objetivo del juego.';
				pista2='2. Dentro de la caja con el candado está la pista para esta respuesta.';
				pista3='3. La respuesta es el gesto que aparece en tu cara cuando eres feliz.';
			}
		}
		if(subpistas==1){
			mensaje=pista1 + '\n' + preg;
		}
		else if(subpistas==2){
			mensaje=pista1 + '\n' + pista2 + '\n' + preg;
		}
		else{
			mensaje=pista1 + '\n' + pista2 + '\n' + pista3 + '\n';
		}
	}
	if(subpistas==3){
		alert('Lleváis '+pistas+' pistas\n' + mensaje);
	}
	else{
		var opcion=confirm('Lleváis '+pistas+' pistas\n' + mensaje);
		if (opcion == true) {
	        subpistas++;
	        pistas++;
	        alertpistas();
		}
	}
}
$('#pista').click(function(){
	alertpistas();
});
//cambio pruebas
$('#boton0').click(function(){
	zoomout();
	prueba=1;//aquí es 1
	$('#p0').addClass('none').removeClass('flex');
	$('#con').addClass('none').removeClass('flex');
	$('#wrong').addClass('none');
	$('.fondoindex.p1').removeClass('none');
	$('.fondoindex.p0').addClass('none');
	setTimeout(function(){
		$('#p1').addClass('flex').removeClass('none');
		$('#respuesta').addClass('flex').removeClass('none');
		cargarlaberinto();
		temporizador();
	}, 800);
});
$('#verificar').click(function(){
	verificar();
});
$(document).on('keyup', function (e) {
    if (e.which === 'Enter' || e.which === 13) {
		$('#resp').prop('readonly', true);
    	verificar();
    }
});
function verificar(){
	zoomout();
	function ok(){
		clearInterval(f);
		clearInterval(h);
		clearInterval(k);
		f=null;
		h=null;
		k=null;	
	}
	if(prueba==1){
		if($('#resp').val().toLowerCase().trim()=='mogwai'){
			prueba=2;
			subpistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p1').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p2').removeClass('none');
			$('.fondoindex.p1').addClass('none');
			setTimeout(function(){
				$('#p2').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				textoterminator();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
	else if(prueba==2){
		if($('#resp').val().toLowerCase().trim()=='connor'){
			prueba=3;
			subpistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p2').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p3').removeClass('none');
			$('.fondoindex.p2').addClass('none');
			setTimeout(function(){
				$('#p3').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				cazafantasmas();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
	else if(prueba==3){
		if($('#resp').val().trim()=='2368'){
			prueba=4;
			subpistas=0;
			segundopistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p3').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p4').removeClass('none');
			$('.fondoindex.p3').addClass('none');
			setTimeout(function(){
				$('#p4').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				epicas();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}	
	else if(prueba==4){
		if($('#resp').val().toLowerCase().trim()=='espada' ||  $('#resp').val().toLowerCase().trim()=='espadas'){
			prueba=5;
			subpistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p4').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p5').removeClass('none');
			$('.fondoindex.p4').addClass('none');
			setTimeout(function(){
				$('#p5').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				backfuture();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
	else if(prueba==5){
		if($('#resp').val().replace(/[^0-9]+/g, '').trim()=='142020'){
			prueba=6;
			subpistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p5').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p6').removeClass('none');
			$('.fondoindex.p5').addClass('none');
			setTimeout(function(){
				$('#p6').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				matrix();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
	else if(prueba==6){
		if($('#resp').val().trim().toLowerCase().replace( /[^a-z]+/g, 'a')=='oraculo'){
			prueba=7;
			subpistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p6').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p7').removeClass('none');
			$('.fondoindex.p6').addClass('none');
			setTimeout(function(){
				$('#p7').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				gooniessimon();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
	else if(prueba==7){
		if($('#resp').val().trim().toLowerCase()=='willy'){
			prueba=8;
			subpistas=0;
			$('#respuesta').addClass('none').removeClass('flex');
			$('#wrong').addClass('none');
			$('#resp').val('');
			$('#p7').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p8').removeClass('none');
			$('.fondoindex.p7').addClass('none');
			setTimeout(function(){
				$('#p8').removeClass('none').addClass('flex');
				$('#respuesta').removeClass('none').addClass('flex');
				starwars();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
	else if(prueba==8){
		if($('#resp').val().trim()=='4561'){
			segundopistas=1;
			subpistas=0;
			fallo()
		}
		else if($('#resp').val().trim().toLowerCase()=='sonrisa'){
			clearInterval(elcrono);
			prueba=9;
			subpistas=0;
			segundopistas=0;
			document.getElementById('crono').style.display = 'none';
			$('#respuesta').addClass('none').removeClass('flex');
			$('#resp').val('');
			$('.res').addClass('none');
			$('#dfoto').removeClass('none');
			$('#p8').addClass('none').removeClass('flex');
			ok();
			$('.fondoindex.p0').removeClass('none');
			$('.fondoindex.p8').addClass('none');
			setTimeout(function(){
				$('#p9').addClass('flex').removeClass('none');
				$('#respuesta').addClass('flex').removeClass('none');
				formatovideo();
			}, 800);
		}
		else $('#wrong').removeClass('none');
	}
}
//gremlins
function cargarlaberinto(){
	if(prueba==1){
		//panel inicial
		var alto=$('#juego').height()-$('#p1').height();
		$('#p1').addClass('pr');
		$('#laberinto').removeClass('none');
		var canvas=document.getElementById('laberinto');			
		canvas.height=alto;
		canvas.width=canvas.height;
		if(canvas.width>$('#juego').width()*0.98){
			canvas.width=$('#juego').width() * 0.98;
			canvas.height=canvas.width;
		}
		var cellSize=canvas.width/9;
		var ctx=canvas.getContext('2d');
		//patrón
		var suelo=document.createElement('canvas');
		var baldosa=suelo.getContext('2d');
		suelo.width=cellSize;
		suelo.height=cellSize;
		baldosa.drawImage(images[0], 0, 0, cellSize, cellSize);
		for (var x=0; x < 9; x++){
		    for (var y=0; y < 9; y++){
		    	ctx.drawImage(suelo, cellSize*x, cellSize*y);
		    }
		}
		//gizmo
		var prota=document.createElement('canvas');
		var lugargizmo=prota.getContext('2d');
		lugargizmo.drawImage(images[1], 0, 0, cellSize, cellSize);
		ctx.drawImage(prota, 0, 0);
		//stripe
		var malo=document.createElement('canvas');
		var lugarmalo=malo.getContext('2d');
		lugarmalo.drawImage(images[2], 0, 0, cellSize, cellSize);
		//interrogación 
		var camino=document.createElement('canvas');
		var paso=camino.getContext('2d');
		paso.drawImage(images[3], 0, 0, cellSize, cellSize);
		ctx.drawImage(camino, cellSize, 0);
		ctx.drawImage(camino, 0, cellSize);
		//puerta
		var puerta=document.createElement('canvas');
		var pomo=puerta.getContext('2d');
		pomo.drawImage(images[4], 0, 0, cellSize, cellSize);
		ctx.drawImage(puerta, cellSize*8, cellSize*8);
		//laberinto
		var alto=0;
		var ancho=0;
		var laberinto=[
		  [0, 1, 1, 1, 1, 1, 1, 1, 1],
		  [0, 0, 0, 1, 1, 1, 1, 1, 1],
		  [1, 1, 0, 1, 0, 0, 0, 1, 1],
		  [1, 1, 0, 1, 0, 1, 0, 1, 1],
		  [1, 1, 0, 1, 0, 1, 0, 0, 1],
		  [1, 1, 0, 0, 0, 1, 1, 0, 1],
		  [1, 1, 1, 1, 1, 1, 1, 0, 1],
		  [1, 1, 1, 1, 1, 1, 1, 0, 0],
		  [1, 1, 1, 1, 1, 1, 1, 1, 0]
		];
		var andado=[
		  [1, 2, 0, 0, 0, 0, 0, 0, 0],
		  [2, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		  [0, 0, 0, 0, 0, 0, 0, 0, 0],
		];
		formatolaberinto(alto, ancho, cellSize, andado, ctx, suelo, prota, camino, puerta, canvas);
		canvas.addEventListener('touchstart', (e)=> {
			zoomerror();
			var fin=0;
			var ctrl=0;
			var i=0;
			var x=0;
			var y=0;
			for (var i=0; i < e.touches.length; i++){
				var casillax=e.touches[i].clientX-$('#laberinto').offset().left;
				var casillay=e.touches[i].clientY-$('#laberinto').offset().top;
			}
			for (i=0; i<9; i++){
				if(cellSize*i<casillax){
					x=i;
				}
				if(cellSize*i<casillay){
					y=i;
				}
			} 
			if(andado[x][y]==2 && laberinto[x][y]==0){
				ctrl=1; 
			}
			else if(andado[x][y]==2 && laberinto[x][y]==1){
				ctrl=2;
			}
			else ctrl=0;
			if(ctrl==1){
			    alrededornuevo(x-1, y);
			    alrededornuevo(x+1, y);
			    alrededornuevo(x, y-1);
			    alrededornuevo(x, y+1);
		    	function alrededornuevo(i, j){
		    		if(i>-1 && j>-1 && i<9 && j<9){
						if(andado[i][j]==1){
				    		andado[i][j]=3;
				    		alrededorviejo(i-1, j);
				    		alrededorviejo(i+1, j);
				    		alrededorviejo(i, j-1);
				    		alrededorviejo(i, j+1);
				    	}
				    	else if(andado[i][j]==0){
				    		andado[i][j]=2;
				    	}
				    }
			    }
			    function alrededorviejo(k, m){
		    		if(k>-1 && m>-1 && k<9 && m<9){
			    		if(andado[k][m]==2){
			    			andado[k][m]=4;
		    			}
		    		}
		    	}
		    	andado[x][y]=1;
		    	formatolaberinto(alto, ancho, cellSize, andado, ctx, suelo, prota, camino, puerta, canvas);	    	
				if(andado[8][8]==1){
					fin=1;
				}
			}
			else if(ctrl==2){
				// Iniciar la animación
				var escal=0;
				var sitiox=0;
				var sitioy=0;
				var scale = 1;
				var posx=x * cellSize;
				var posy=y * cellSize;
				ctx.drawImage(images[2], posx, posy, cellSize, cellSize);
				setTimeout(f=setInterval(animate, 1, images[2]), 2000);
			}
			if(fin==1){
				fin=0;			
				var escal=0;
				var sitiox=0;
				var sitioy=0;
				var scale = 1;
				var posx=x * cellSize;
				var posy=y * cellSize;
				setTimeout(f=setInterval(animate, 1, images[1]), 1000);
			}
			function animate(foto){
				ctx.drawImage(foto, posx, posy, cellSize*scale, cellSize*scale);
				if(cellSize*scale<canvas.width){
					scale += 0.05;			
				}
				else escal=1;
				if(posy>0){
					if(posy+cellSize*scale>canvas.height){
						posy=canvas.height-cellSize*scale;
					}
					else posy=posy-1;
				}
				else sitioy=1;
				if(posx>0){
					if(posx+cellSize*scale>canvas.width){
						posx=canvas.width-cellSize*scale;
					}
					else posx=posx-1;
				}
				else sitiox=1;
				if(escal==1 && sitioy==1 && sitiox==1){
					clearInterval(f);
					f=null;
					setTimeout(limpiar, 1000);
					if(foto==images[2]){
						andado=[
							[1, 2, 0, 0, 0, 0, 0, 0, 0],
							[2, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
							[0, 0, 0, 0, 0, 0, 0, 0, 0],
						];					
					}
					function limpiar(){	
						formatolaberinto(alto, ancho, cellSize, andado, ctx, suelo, prota, camino, puerta, canvas);
						if(foto==images[1]){
							ctx.drawImage(images[5], 1*cellSize, 1*cellSize, cellSize, cellSize);
							ctx.drawImage(images[6], 4*cellSize, 2*cellSize, cellSize, cellSize);
							ctx.drawImage(images[7], 5*cellSize, 4*cellSize, cellSize, cellSize);
							ctx.drawImage(images[8], 3*cellSize, 6*cellSize, cellSize, cellSize);
							ctx.drawImage(images[9], 4*cellSize, 7*cellSize, cellSize, cellSize);
							ctx.drawImage(images[10], 7*cellSize, 7*cellSize, cellSize, cellSize);
						}
						var i=0;
						var alto=0;
						var ancho=0;
					}
				}
			}
		});
	}
}
function formatolaberinto(alto, ancho, cellSize, andado, ctx, suelo, prota, camino, puerta, canvas){
	if(prueba==1){
		ctx.fillStyle='black';
		ctx.fillRect(0, 0, canvas.width, canvas.width);
		for (var x=0; x < 9; x++){
		    for (var y=0; y < 9; y++){
		    	anchopre=x * cellSize;
		        altopre=y * cellSize;
		        if(andado[x][y]==1){
					ctx.drawImage(prota, anchopre, altopre);
					alto=altopre;
					ancho=anchopre;
		        }
		    	else if(x==8 && y==8){
		        	ctx.drawImage(puerta, anchopre, altopre);
		        }
				else if(andado[x][y]==2){
					ctx.drawImage(suelo, anchopre, altopre);
		        	ctx.drawImage(camino, anchopre, altopre);
		        }
		        else if(andado[x][y]==3){
		            ctx.fillStyle='white';
		            ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
		        }
		        else ctx.drawImage(suelo, anchopre, altopre);
		    }
		}
	}
}
//terminator
function textoterminator(){
	if(prueba==2){
		var texto= 'ACCEDIENDO A ARCHIVOS DE LA BASE DE DATOS.';
		escribirLetra(texto, 'typewriter', 0, 0);
	}
}	
function textoterminator2(){
	if(prueba==2){
		document.getElementById('typewriter').innerHTML='';
		var texto= 'INICIANDO REPRODUCCIÓN DE LA HISTORIA DEL T-800, MODELO 101.';
		escribirLetra(texto, 'typewriter', 0, 1);
	}
}	
function textoterminator3(){
	if(prueba==2){
		document.getElementById('typewriter').innerHTML='';
		var texto= 'HA*E 35 AÑ*S FUI E*VIADO DESDE 2029 A 1984 PARA ELIMI*AR A LA MADRE DEL LÍDER DE LA RESISTENCIA C*NT*A SKYNET EN EL FUTURO. MI MISIÓN ERA ***SOLIDAR EL GOBIER** DE SKYNET Y ASEGU*AR QUE LOS HUMANOS FUERAN EXTERMINADOS. A PESAR DE MIS ESFUERZOS, FRA*ASÉ. P*STERIORME*TE, EN 1991, FUI REPROGRAMADO Y ME CO*VERTÍ EN PR*TECTO* DEL HIJO, JUNTO AL QUE ***OCÍ LA HUMA*IDAD. VARIAS MISI*NES DESPUÉS LOG*AMOS EVITAR LA *ATÁSTROFE Y SE ASEGUR* U* FUTURO DO*DE L*S HUMANOS Y LAS MÁQUINAS PUEDEN COEXISTI*.';
		escribirLetra(texto, 'typewriter', 0, 2);
	}
}
function textoterminator4(){
	if(prueba==2){
		$('#typewriter2').removeClass('none');
		document.getElementById('typewriter2').innerHTML='';
		var texto= 'AHORA DEBÉIS SEGUIR PROTEGIENDO EL MUNDO. EL CÓDIGO DE SEGURIDAD ESTÁ EN ESTA RETRANSMISIÓN PERO NO ESTÁ. SAYONARA';
		escribirLetra(texto, 'typewriter2', 0);
	}
}
function escribirLetra(texto, lugar, i, funcion){
	if(prueba==2){
		if (i < texto.length) {
			if(texto.charAt(i)=='*'){
				document.getElementById(lugar).innerHTML += '<span class="negro">_</span>';
			}
			else{
				document.getElementById(lugar).innerHTML += texto.charAt(i);
			}
			i++;
			setTimeout(escribirLetra, 30, texto, lugar, i, funcion);
		}
		else{
			if(funcion==0){
				setTimeout(textoterminator2,2000);
			}
			else if(funcion==1){
				setTimeout(textoterminator3,2000);
			}
			else if(funcion==2){
				setTimeout(textoterminator4,2000);
			}
		}
	}
}
//cazafantasmas
function cazafantasmas(){
	if(prueba==3){
		var alto=$('#juego').height()-$('#p3').height();
		$('#p3').addClass('pr');
		var caza=document.getElementById('caza');
		var caza1=document.getElementById('caza1');
		var caza2=document.getElementById('caza2');		
		var rayo=document.createElement('canvas');
		var trampa=document.createElement('canvas');
		if(alto>$('#juego').width()){
			caza.width=window.innerWidth * 0.98;
			caza.height=caza.width;
		}
		else{
			caza.height=alto;
			caza.width=alto;
		}
		caza1.height=caza.height;
		caza2.height=caza.height;
		rayo.height=caza.height;
		trampa.height=caza.height;
		caza1.width=caza.height;
		caza2.width=caza.height;
		rayo.width=caza.height;
		trampa.width=caza.height;
		var altotrampa=images[14].height*caza.width/images[14].width;
		var buster=caza.getContext('2d');
		var buster1=caza1.getContext('2d');
		var buster2=caza2.getContext('2d');
		var morado=rayo.getContext('2d');
		var cerrada=trampa.getContext('2d');
		var posx;
		var posy;
		buster.drawImage(images[11], 0, 0, caza.width, caza.height);
		$('#caza').removeClass('none');
		var marca=document.createElement('canvas');
		marca.height=caza.height*0.1;
		marca.width=marca.height;
		var proh=marca.getContext('2d');
		proh.drawImage(images[15], 0,0, marca.height, marca.height);
		morado.drawImage(images[16], 0,0, rayo.width, rayo.height);
		cerrada.drawImage(images[14], 0,0, trampa.width, trampa.height);
		caza.addEventListener('touchstart', (e)=> {
			zoomerror();
			var c=0;
			for (var i=0; i < e.touches.length; i++){
				var casillax=e.touches[i].clientX-$('#caza').offset().left;
				var casillay=e.touches[i].clientY-$('#caza').offset().top;
			}
			if($('#ctrl1').val()==0){
				if(casillax>caza.width*0.22 && casillax<caza.width*0.34 && casillay>caza.width*0.1 && casillay<caza.width*0.2){
					buster.drawImage(marca, caza.width*0.23, caza.width*0.11);
					$('#ctrl1').val('1');
					c++;
				}
			}
			else c++;
			if($('#ctrl2').val()==0){
				if(casillax>caza.width*0.04 && casillax<caza.width*0.125 && casillay>caza.width*0.28 && casillay<caza.width*0.35){
					buster.drawImage(marca, caza.width*0.05, caza.width*0.29);
					$('#ctrl2').val('1');
					c++;
				}
			}
			else c++;
			if($('#ctrl3').val()==0){
				if(casillax>caza.width*0.61 && casillax<caza.width*0.71 && casillay>caza.width*0.26 && casillay<caza.width*0.38){
					buster.drawImage(marca, caza.width*0.61, caza.width*0.29);
					$('#ctrl3').val('1');
					c++;
				}
			}
			else c++;
			if($('#ctrl4').val()==0){
				if(casillax>caza.width*0.945 && casillax<caza.width && casillay>caza.width*0.18 && casillay<caza.width*0.26){
					buster.drawImage(marca, caza.width*0.93, caza.width*0.17);
					$('#ctrl4').val('1');
					c++;
				}
			}
			else c++;
			if($('#ctrl5').val()==0){
				if(casillax>caza.width*0.29 && casillax<caza.width*0.41 && casillay>caza.width*0.45 && casillay<caza.width*0.66){
					buster.drawImage(marca, caza.width*0.3, caza.width*0.51);
					$('#ctrl5').val('1');
					c++;
				}
			}
			else c++;
			if($('#ctrl6').val()==0){
				if(casillax>caza.width*0.1 && casillax<caza.width*0.2 && casillay>caza.width*0.61 && casillay<caza.width*0.7){
					buster.drawImage(marca, caza.width*0.1, caza.width*0.63);
					$('#ctrl6').val('1');
					c++;
				}
			}
			else c++;
			if($('#ctrl7').val()==0){
				if(casillax>caza.width*0.78 && casillax<caza.width*0.92 && casillay>caza.width*0.61 && casillay<caza.width*0.74){
					buster.drawImage(marca, caza.width*0.79, caza.width*0.66);
					$('#ctrl7').val('1');
					c++;
				}
			}
			else c++;
			if(c==7){				
				setTimeout(function(){
					buster1.drawImage(images[12], 0, 0, caza1.width, caza1.height);
					$('.p3a').addClass('none');
				}, 600);
				setTimeout(function(){
					$('.p3b').removeClass('none');
					segundopistas=1;
					subpistas=0;
				}, 1500);
			}		
		});
		caza1.addEventListener('touchstart', (e)=> {
			zoomerror();
			for (var i=0; i < e.touches.length; i++){
				var casillax=e.touches[i].clientX-$('#caza1').offset().left;
				var casillay=e.touches[i].clientY-$('#caza1').offset().top;
			}
			if(casillax>caza1.width*0.28 && casillax<caza1.width*0.74 && casillay>caza1.height*0.72 && casillay<caza1.height*0.92){
				buster2.drawImage(images[13], 0, 0, caza2.width, caza2.height);
				$('#caza1').addClass('none');
				$('#caza2').removeClass('none');
				clearInterval(f);
				f=null;
				scale1=0.1;
				scale2=0.1;
				escal=0;
				escal1=0;
				escal2=0;
				sitiox=0;
				sitioy=0;
				posx=(caza2.width-rayo.width*scale1)/2;
				posy=caza.height-altotrampa/2;
				f=setInterval(animacion,1);
			}
			function animacion(){
				buster2.drawImage(images[13], 0, 0, caza.width, caza.height);
				buster2.drawImage(rayo, posx, posy, rayo.width*scale1, rayo.height*scale2);
				buster2.drawImage(images[14], 0, caza.height-altotrampa, caza.width, altotrampa);
				if(rayo.height*scale2<caza2.height){
					scale2 += 0.01;			
				}
				else escal2=1;
				if(posy>0){
					if(posy+rayo.height*scale2>caza2.height){
						posy=caza2.height-rayo.height*scale2;
					}
					else posy=posy-2.5;
				}
				else sitioy=1;
				if(escal2==1 && sitioy==1){
					if(rayo.width*scale1<caza2.width){
						scale1 += 0.01;			
					}
					else escal=1;
					if(posx>0){
						posx=(caza2.width-rayo.width*scale1)/2;
					}
					else sitiox=1;
				}
				if(escal==1 && sitiox==1){
					clearInterval(f);
					f=null;
				}
			}
		});
		caza2.addEventListener('touchstart', (e)=> {
			zoomerror();
			for (var i=0; i < e.touches.length; i++){
				var casillax=e.touches[i].clientX-$('#caza2').offset().left;
				var casillay=e.touches[i].clientY-$('#caza2').offset().top;
			}
			if(casillax>caza2.width*0.28 && casillax<caza2.width*0.74 && casillay>caza2.height*0.72 && casillay<caza2.height*0.92){
				$('#caza2').addClass('none');
				$('#caza1').removeClass('none');
			}
		});
	}	
}
//fantasia épica
function epicas(){
	if(prueba==4){
		function calcancho(img){		
			var alto=$('#juego').height()-$('#p4').height();
			var ancho=img.width*(alto/img.height);
			return ancho;
		}		
		var alto=$('#juego').height()-$('#p4').height();
		//Conan
		var cconan=document.createElement('canvas');
		cconan.height=alto;
		var pconan=cconan.getContext('2d');
		ancho=calcancho(images[17]);
		cconan.width=ancho;
		pconan.drawImage(images[17], 0,0, ancho, alto);
		//willow
		var cwillow=document.createElement('canvas');
		cwillow.height=alto;
		var pwillow=cwillow.getContext('2d');
		ancho=calcancho(images[18]);
		cwillow.width=ancho;
		pwillow.drawImage(images[18], 0,0, ancho, alto);
		//halcon
		var chalcon=document.createElement('canvas');
		chalcon.height=alto;
		var phalcon=chalcon.getContext('2d');
		ancho=calcancho(images[19]);
		chalcon.width=ancho;
		phalcon.drawImage(images[19], 0,0, ancho, alto);
		//inmortales
		var cinmor=document.createElement('canvas');
		cinmor.height=alto;
		var pinmor=cinmor.getContext('2d');
		ancho=calcancho(images[20]);
		cinmor.width=ancho;
		pinmor.drawImage(images[20], 0,0, ancho, alto);
		//opsanscon
		var cstar1=document.createElement('canvas');
		cstar1.height=alto;
		var pstar1=cstar1.getContext('2d');
		ancho=calcancho(images[21]);
		cstar1.width=ancho;
		pstar1.drawImage(images[21], 0,0, ancho, alto);
		//guerrero13
		var cguerrero=document.createElement('canvas');
		cguerrero.height=alto;
		var pguerrero=cguerrero.getContext('2d');
		ancho=calcancho(images[22]);
		cguerrero.width=ancho;
		pguerrero.drawImage(images[22], 0,0, ancho, alto);
		//braveheart
		var cbrave=document.createElement('canvas');
		var pbrave=cbrave.getContext('2d');
		cbrave.height=alto;
		ancho=calcancho(images[23]);
		cbrave.width=ancho;
		pbrave.drawImage(images[23], 0,0, ancho, alto);
		//primer caballero
		var ccaballero=document.createElement('canvas');
		ccaballero.height=alto;
		var pcaballero=ccaballero.getContext('2d');
		ancho=calcancho(images[24]);
		ccaballero.width=ancho;
		pcaballero.drawImage(images[24], 0,0, ancho, alto);
		//zorro	
		var czorro=document.createElement('canvas');
		czorro.height=alto;
		var pzorro=czorro.getContext('2d');	
		ancho=calcancho(images[25]);
		czorro.width=ancho;
		pzorro.drawImage(images[25], 0,0, ancho, alto);
		//todos
		var ctodos=document.createElement('canvas');
		ctodos.height=alto;
		$('#p4').addClass('pr');
		ptodos=ctodos.getContext('2d');
		var posx=0;
		var ancho=0;
		var anchotodos=0;
		var afoto= [cwillow, cconan, chalcon, cinmor, cstar1, cguerrero, cbrave, ccaballero, czorro];
		afoto.forEach((a)=>{
			ancho+=a.width
			ctodos.width=ancho;
			if(a.width>anchotodos){
				anchotodos=a.width;
			}
		});
		afoto.forEach((a)=>{
			ptodos.drawImage(a, posx, 0);
			posx+=a.width;
		});
		$('#epicas').removeClass('none');
		var epi=document.getElementById('epicas');
		epi.height=alto;
		epi.width=anchotodos;
		var peli=epi.getContext('2d');					 
		animarcartel(ctodos, epi);
		function animarcartel(ctodos, epi){	
			var posx2=epi.width;
			var posx3=epi.width+3;
			f=setInterval(frame, 0.02);	
			function frame(){
				peli.drawImage(ctodos, posx2, 0);
				if(posx2>0-ctodos.width+epi.width){
					posx2=posx2-2;
				}
				else if(posx2>0-ctodos.width){					
						posx2=posx2-2;
						posx3=posx3-2;						
						peli.drawImage(ctodos, posx2, 0);
						peli.drawImage(ctodos, posx3, 0);
				}
				else{
					clearInterval(f);
					f=null;
					posx2=posx3;
					posx3=epi.width+3;
					f=setInterval(frame, 0.02);
				}
			}
		}
	}
}
//regreso al futuro
function backfuture(){
	if(prueba==5){
		var back=document.getElementById('back');
		back.width=window.innerWidth * 0.98;
		var regreso=back.getContext('2d');
		back.height=images[26].height*(back.width/images[26].width);
		if(back.height+$('#p5').height()>$('#juego').height()){
			back.height=$('#juego').height()-$('#p5').height();
			back.width=images[26].width*(back.height/images[26].height);
		}
		$('#p5').addClass('pr');
		regreso.drawImage(images[26], 0, 0, back.width, back.height);
		$('#back').removeClass('none');
	}	
}
//matrix
function matrix(){
	if(prueba==6){
		var para;
		var w;
		var fuente;
		var posy;
		var c;
		var alto;
		var letra;
		var escala;
		var fallo=0;
		var correct=0;
		var altot=$('#juego').height()-$('#p6').height();
		$('#p6').addClass('pr');
		$('.p6').removeClass('none');
		var agente=document.createElement('canvas');
		var tanque=document.getElementById('mat1b');
		var trinity=document.getElementById('mat2b');
		var neo=document.getElementById('mat3b');
		var morfeo=document.getElementById('mat4b');
		var ella=document.getElementById('mat5b');
		agente.width=Math.floor(window.innerWidth * 0.19);
		agente.height=agente.width;
		var asmith=agente.getContext('2d');
		var ftanque=tanque.getContext('2d');
		var ftrinity=trinity.getContext('2d');
		var fneo=neo.getContext('2d');
		var fmorfeo=morfeo.getContext('2d');
		var fella=ella.getContext('2d');		
		asmith.drawImage(images[27], 0, 0, agente.width, agente.width);
		agentes=document.getElementsByClassName('p6a');
		for(i=0; i<agentes.length; i++){
			agentes[i].width=agente.width;
			agentes[i].height=agente.width;
			var codigo=agentes[i].getContext('2d');
			codigo.drawImage(agente, 0, 0);
		}
		tanque.width=agente.width;
		tanque.height=agente.width;
		ftanque.drawImage(images[28], 0, 0, tanque.width, tanque.width);
		trinity.width=agente.width;
		trinity.height=agente.width;
		ftrinity.drawImage(images[29], 0, 0, trinity.width, trinity.width);
		neo.width=agente.width;
		neo.height=agente.width;
		fneo.drawImage(images[30], 0, 0, neo.width, neo.width);
		morfeo.width=agente.width;
		morfeo.height=agente.width;
		fmorfeo.drawImage(images[31], 0, 0, morfeo.width, morfeo.width);
		ella.width=agente.width;
		ella.height=agente.width;
		fella.drawImage(images[32], 0, 0, ella.width, ella.width);
		$('#mat1b').on('click', function (){
			if($('#ctrlm').val()!='b'){
				cambio(null, null, $('#mat2'), $('#mat2b'));
				$('#ctrlm').val('b');
			}
		});
		$('#mat1').on('click', function (){
			if($('#ctrlm').val()!='a'){
				cambio(null, null, $('#mat2'), $('#mat2b'));
				$('#ctrlm').val('a');
			}
		});
		$('#mat2b').on('click', function (){
			if($('#ctrlm').val()!='b'){
				cambio($('#mat1'), $('#mat1b'), $('#mat3'), $('#mat3b'));
				$('#ctrlm').val('b');
			}
		});
		$('#mat2').on('click', function (){
			if($('#ctrlm').val()!='a'){
				cambio($('#mat1'), $('#mat1b'), $('#mat3'), $('#mat3b'));
				$('#ctrlm').val('a');
			}
		});
		$('#mat3b').on('click', function (){
			if($('#ctrlm').val()!='b'){
				cambio($('#mat2'), $('#mat2b'), $('#mat4'), $('#mat4b'));
				$('#ctrlm').val('b');
			}
		});
		$('#mat3').on('click', function (){
			if($('#ctrlm').val()!='a'){
				cambio($('#mat2'), $('#mat2b'), $('#mat4'), $('#mat4b'));
				$('#ctrlm').val('a');
			}
		});
		$('#mat4b').on('click', function (){
			if($('#ctrlm').val()!='b'){
				cambio($('#mat3'), $('#mat3b'), $('#mat5'), $('#mat5b'));
				$('#ctrlm').val('b');
			}
		});
		$('#mat4').on('click', function (){
			if($('#ctrlm').val()!='a'){
				cambio($('#mat3'), $('#mat3b'), $('#mat5'), $('#mat5b'));
				$('#ctrlm').val('a');
			}
		});
		$('#mat5b').on('click', function (){
			if($('#ctrlm').val()!='b'){
				cambio($('#mat4'), $('#mat4b'), null, null);
				$('#ctrlm').val('b');
			}
		});
		$('#mat5').on('click', function (){
			if($('#ctrlm').val()!='a'){
				cambio($('#mat4'), $('#mat4b'),null, null);
				$('#ctrlm').val('a');
			}
		});
		function cambio(ant, antcon, sig, sigcon, clase){
			var c=0;
			if(ant!=null){
				if($(ant).hasClass('none')){
					$(antcon).addClass('none');
					$(ant).removeClass('none');
				}
				else{
					$(ant).addClass('none');
					$(antcon).removeClass('none');
				}
			}
			if(sig!=null){
				if($(sig).hasClass('none')){
					$(sigcon).addClass('none');
					$(sig).removeClass('none');
				}
				else{
					$(sig).addClass('none');
					$(sigcon).removeClass('none');
				}
			}
			$('.p6b').each(function() {
		  		if($(this).hasClass('none')==true){
		  			c=1;
		  		}
			});
			if(c==0){
				$('.p6b').addClass('none');
				$('#mat3b').removeClass('none');
				neo=document.getElementById('mat3b');
				ancho=$('#mat3b').innerWidth();
				alto=ancho;
				neo.width=window.innerWidth * 0.98;
				neo.height=neo.width;
				if(neo.height>altot){
					neo.height=altot;
					neo.width=neo.height;
				}
				escala=1;
				errordecarga();
				f=setInterval(neofun, 20);
			}
		}
		function neofun(){
			escala+=0.2;
			if(escala>5){
				escala+=0.7;
			}
			pos=Math.floor(neo.width/2-ancho*escala/2);
			fneo.drawImage(images[30], pos, pos, Math.floor(ancho*escala), Math.floor(ancho*escala));
			if(Math.floor(ancho*escala)>neo.width*4){
				clearInterval(f);
				f=null;
				letras();
			}
		}
		function letras(){
			w=neo.width;
			alto=neo.height;
			fuente=Math.floor(w/100);
			c=0;
			para=0;
			var cols=Math.floor(w/(fuente+fuente*0.05));
			posy=Array(cols).fill(0);
			h=setInterval(caracter,30, posy);
		}
		function caracter(){
			fneo.fillStyle='#0001';
			fneo.fillRect(0, 0, w, alto);
			fneo.fillStyle='#0f0';
			fneo.font=fuente + 'px daedra';
			posy.forEach((y,ind)=>{
				do {
				  letra=Math.random()*122;
				}
				while (letra<48 || (letra>57 && letra<65) || (letra>90 && letra<97));
				const text=String.fromCharCode(letra);
				const x=Math.floor(ind*fuente);
				fneo.fillText(text, x, Math.floor(y*fuente+fuente*0.4));
				if(y>20 + Math.random()*neo.height*0.1){
					y=0;
				}
				else y++;
				posy[ind]=y;
			});
			if(fuente<w/25){
				fuente+=0.5;
			}
			else{
				clearInterval(h);
				h=null;
				k=setInterval(caracter2,30, posy);
			}
		}
		function caracter2(){			
			fallo=1;
			c++;
			fneo.fillStyle='#0001';
			fneo.fillRect(0, 0, w, alto);
			fneo.fillStyle='#0f0';
			fneo.font=fuente + 'px daedra';
			posy.forEach((y,ind)=>{
				const x=Math.floor(ind*fuente);
				do {
				  letra=Math.random()*122;
				}
				while (letra<48 || (letra>57 && letra<65) || (letra>90 && letra<97));
				var text;
				if(y==7){
					if((c>32 && (ind==10||ind==11))||(c>50 && ind==14)||(c>68 && ind==13)||(c>100 && (ind==9||ind==12||ind==15))){
						text='';
					}
					else text=String.fromCharCode(letra);
				}
				else if(y==4){
					if((c>20 && (ind==8||ind==18))||(c>32 && ind==12)||(c>50 && ind==7)||(c>68 && (ind==10||ind==11))||(c>82 && (ind==14||ind==15||ind==17))||(c>100 && ind==9)){
						text='';
					}
					else text=String.fromCharCode(letra);
				}
				else text=String.fromCharCode(letra);
				fneo.fillText(text, x, Math.floor(y*fuente+fuente*0.4));
				if(y>12 + Math.random()*20){
					y=0;
				}
				else y++;
				posy[ind]=y;
			});
			if(c>20){
				fneo.font=Math.floor(fuente*0.98) + 'px opsans';
				fneo.fillText('o', Math.floor(fuente*8), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('l', Math.floor(fuente*18), Math.floor(4*fuente+fuente*0.4));			
			}
			if(c>32){
				fneo.font=Math.floor(fuente*0.98) + 'px opsans';
				fneo.fillText('a', Math.floor(fuente*12), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('R', Math.floor(fuente*10), Math.floor(7*fuente+fuente*0.4));
				fneo.fillText('Á', Math.floor(fuente*11), Math.floor(7*fuente+fuente*0.4));			
			}
			if(c>50){
				fneo.font=Math.floor(fuente*0.98) + 'px opsans';
				fneo.fillText('c', Math.floor(fuente*7), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('L', Math.floor(fuente*14), Math.floor(7*fuente+fuente*0.4));

			}
			if(c>68){
				fneo.font=Math.floor(fuente*0.98) + 'px opsans';
				fneo.fillText('f', Math.floor(fuente*10), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('í', Math.floor(fuente*11), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('U', Math.floor(fuente*13), Math.floor(7*fuente+fuente*0.4));			
			}
			if(c>82){
				fneo.font=Math.floor(fuente*0.98) + 'px opsans';
				fneo.fillText('e', Math.floor(fuente*14), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('n', Math.floor(fuente*15), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('e', Math.floor(fuente*17), Math.floor(4*fuente+fuente*0.4));
			}
			if(c>100){
				fneo.font=Math.floor(fuente*0.98) + 'px opsans';
				fneo.fillText('n', Math.floor(fuente*9), Math.floor(4*fuente+fuente*0.4));
				fneo.fillText('O', Math.floor(fuente*9), Math.floor(7*fuente+fuente*0.4));
				fneo.fillText('C', Math.floor(fuente*12), Math.floor(7*fuente+fuente*0.4));
				fneo.fillText('O', Math.floor(fuente*15), Math.floor(7*fuente+fuente*0.4));
			}
		}
		function errordecarga(){
			setTimeout(function(){
				if(fallo==0){
					clearInterval(f);
					clearInterval(h);
					clearInterval(k);
					f=null;
					h=null;
					k=null;
					w=neo.width;
					alto=neo.height;
					fuente=Math.floor(w/25);
					c=0;
					para=0;
					var cols=Math.floor(w/(fuente-1));
					posy=Array(cols).fill(0);
					k=setInterval(caracter2,30, posy);
				}
			},5000);
		}
		
	}
}
//goonies
function gooniessimon(){
	if(prueba==7){
		var alto=$('#juego').height()-$('#p7').height();
		$('#p7').addClass('pr');
		var ancho=images[33].width*(alto/images[33].height);
		var organo=document.getElementById('goonies');
		var org=organo.getContext('2d');
		if(ancho>$('#juego').width()*0.98){
			organo.width=$('#juego').width()*0.98;
			organo.height=images[33].height*(organo.width/images[33].width);
		}
		else{
			organo.height=alto;
			organo.width=ancho;
		}
		org.drawImage(images[33], 0, 0, organo.width, organo.height);
		$('#goonies').removeClass('none');
		var colores=[2, 3, 2, 4, 4, 1, 3, 4];
		var x=-3;
		var y=3;
		var j=0;
		var c=0;
		var vel=1000;
		var r=0;
		var p=0;
		setTimeout(animorga, 1000);
		function animorga(){
			if(x<0){
				var fuente=organo.width*0.2;
				org.font=fuente+'px opsanscon';
				org.fillStyle = "yellow";
				org.textAlign = "center";
				org.fillText(Math.abs(x), organo.width/2, organo.height*0.4);
			}
			else{
				if(colores[x]==1){
					org.drawImage(images[34], 0, 0, organo.width, organo.height);
				}
				else if(colores[x]==2){
					org.drawImage(images[35], 0, 0, organo.width, organo.height);		
				}
				else if(colores[x]==3){						
					org.drawImage(images[36], 0, 0, organo.width, organo.height);
				}
				else if(colores[x]==4){
					org.drawImage(images[37], 0, 0, organo.width, organo.height);				
				}
				else org.drawImage(images[33], 0, 0, ancho, alto);
			}
			if(x==y && y<9){
				$('#ctrlg').val('1');
				org.drawImage(images[33], 0, 0, organo.width, organo.height);
				x=-3;
				var fuente=organo.width*0.18;
				org.font=fuente +'px opsanscon';
				org.fillStyle = "yellow";
				org.textAlign = "center";
				org.fillText('tu turno', organo.width/2, organo.height*0.4);
			}
			else{
				setTimeout(function(){
					org.drawImage(images[33], 0, 0, organo.width, organo.height);
					x++;
					setTimeout(animorga, vel)
				}, vel-(vel/3));
			}
		}
		organo.addEventListener('touchstart', (e)=> {
			zoomerror();
			if($('#ctrlg').val()=='1'){
				p=1;
				for (var i=0; i < e.touches.length; i++){
					var casillax=e.touches[i].clientX-$('#goonies').offset().left;
					var casillay=e.touches[i].clientY-$('#goonies').offset().top;
				}
				if(casillay>organo.height*0.86 && casillay<organo.height*0.97){
					if(casillax>organo.width*0.18 && casillax<organo.width*0.34){
						org.drawImage(images[34], 0, 0, organo.width, organo.height);
						if(colores[j]==1){
							j++;
						}
						else{
							rocas();
						}
					}
					else if(casillax>organo.width*0.341 && casillax<organo.width*0.45){
						org.drawImage(images[35], 0, 0, organo.width, organo.height);
						if(colores[j]==2){
							j++;
						}
						else{
							rocas();
						}
					}
					else if(casillax>organo.width*0.451 && casillax<organo.width*0.59){
						org.drawImage(images[36], 0, 0, organo.width, organo.height);
						if(colores[j]==3){
							j++;
						}
						else{
							rocas();
						}
					}
					else if(casillax>organo.width*0.591 && casillax<organo.width*0.76){
						org.drawImage(images[37], 0, 0, organo.width, organo.height);
						if(colores[j]==4){
							j++;
						}
						else{
							rocas();
						}
					}
					function rocas(){
						r++;
						if(r<3){
							var text='Tecla incorrecta';
						}
						else{
							var text='A empezar otra vez';
						}
						j=0;
						var tresrocas=[images[38], images[39], images[40]];
						$('#ctrlg').val('0');
						var fuente=organo.width*0.1;
						org.font=fuente +'px opsanscon';
						org.fillStyle = "yellow";
						org.textAlign = "center";
						var piedra={};
						var ind=0;
						var ctr=0;
						function piedras() {
							ctr++;
							piedra[ind]=this;
							this.id=ind;
							this.posx=Math.floor(Math.random()*organo.width);
							this.posy=0;
							this.num=Math.floor(Math.random()*3);
							ind++;
						}
						piedras();
						if(r<3){
							f=setInterval(()=>{
								new piedras();
							}, 1000);
							h=setInterval(roc, 1);
						}
						else{
							f=setInterval(()=>{
								new piedras();
							}, 200);
							h=setInterval(roc, 1);
						}
						function roc(){
							org.drawImage(images[33], 0, 0, organo.width, organo.height);
							for(var u in piedra){
								org.drawImage(tresrocas[piedra[u].num], piedra[u].posx, piedra[u].posy-organo.height*0.3, organo.width*0.3, organo.height*0.3)
								if(r==3){
									org.fillText('Tercer error', organo.width*0.5, organo.height*0.3);
								}
								org.fillText(text, organo.width*0.5, organo.height*0.4);
								if(piedra[u].posy<organo.height*0.2+organo.height){
									piedra[u].posy++;
								}
								else{
									delete piedra[u];
									ctr--;
									clearInterval(f);
									f=null;
								}
							}
							if(ctr==0){
								if(r==3){
									y=3;
									j=0;
									r=0;
									vel=1000;
								}
								clearInterval(h);
								h=null;
								setTimeout(function(){
									org.drawImage(images[33], 0, 0, organo.width, organo.height);
								}, 900);
								setTimeout(function(){
									animorga();
								}, 1000);
							}
						}								
					}
					
				}
			}
		});
		organo.addEventListener('touchend', (e)=> {
			if($('#ctrlg').val()=='1' && p=='1'){
				if(j==y){
					c=1;
					j=0;
					x=-3;
					vel=vel-100;
					y++;
					if(y<9){
						setTimeout(function(){
							org.drawImage(images[33], 0, 0, organo.width, organo.height);
						}, 900);
						setTimeout(function(){
							animorga();
						}, 900+vel/3);
					}
					else{
						$('#ctrlg').val(0);
						var posx=organo.width;
						var posy=organo.height;
						var scale=1;
						var an=0;
						var al=0;
						var sc=0;
						k=setInterval(vuelo, 10);
						function vuelo(){							
							org.drawImage(images[33], 0, 0, organo.width, organo.height);
							org.drawImage(images[41], posx, posy, organo.width*scale, organo.height*scale);
							if(posx>organo.width*0.32){
								posx=posx-organo.width*0.011;
							}
							else an=1;
							if(posy>organo.height*0.20){
								posy=posy-organo.height*0.015;
							}
							else al=1;
							if(scale>0.3){
								scale=scale-0.01;
							}
							else sc=1;
							if(an==1 && al==1 && sc==1){
								clearInterval(k);
								k=null;
							}
						}
					}
				}
				org.drawImage(images[33], 0, 0, organo.width, organo.height);
				if(c==1){
					$('#ctrlg').val('0');
					var fuente=organo.width*0.18;
					org.font=fuente+'px opsanscon';
					org.fillStyle = "yellow";
					org.textAlign = "center";
					org.fillText('correcto', organo.width/2, organo.height*0.4);
					c=0;
				}
				p=0;
			}
		});
	}	
}
//STAR WARS
function starwars(){
	if(prueba==8){
		$('#starfondo').height($('#star').height()+$('#star').height()*0.02)
		$('#star').addClass('staranimation');
		$('#starcont').addClass('starcontanimation');
	}
}
function fallo(){
	if(prueba==8){
		segundopistas=1;
		subpistas=0;
		$('#starfondo').addClass('none');
		$('#candado').removeClass('none');
	}
}
//final
function formatovideo() {
	if(prueba==9){
		$('#respuesta').height($('#dfoto').height());
		$('#juego').height($('#vertical').height()-$('#respuesta').height());
		$('#juego').css({'margin-top': 0});
		$('#respuesta').css({'margin-top': $('#juego').height()});
		var text1= document.getElementById('textofinal1');
		text1.width=$('#textofinal1').width();
		text1.height=$('#textofinal1').width()*0.3;
		var txt1=text1.getContext('2d');
		txt1.fillStyle = "black";
		txt1.fillRect(0,0,text1.width, text1.height)
		var fuente=text1.width*0.07;
		txt1.font=fuente+'px opsanscon';
		txt1.fillStyle = "yellow";
		txt1.textAlign = "center";
		txt1.fillText('FELICIDADES', text1.width*0.5, text1.height*0.2);
		var fuente=text1.width*0.06;
		txt1.font=fuente+'px opsanscon';
		txt1.textAlign = "left";
		txt1.fillText('Habéis completado todas las pruebas', text1.width*0.05, text1.height*0.4);
		txt1.fillText('en un tiempo de...', text1.width*0.05, text1.height*0.6);
		txt1.fillStyle = "white";
		txt1.fillRect(0, text1.height*0.72,text1.width, text1.height-text1.height*0.72);
		var fuente=text1.width*0.07;
		txt1.font=fuente+'px liber';
		txt1.fillStyle = "#bf360c";
		txt1.textAlign = "center";
		txt1.fillText($('#reloj').text(), text1.width*0.5, text1.height*0.92);
		var txtpistas;
		if(pistas==0){
			txtpistas= 'sin usar ninguna pista';
		}
		else{
			txtpistas= 'y usado ' + pistas + ' pistas';
		}
		var fuente=text1.width*0.038;
		txt1.font=fuente+'px opsanscon';
		txt1.textAlign = 'right';
		txt1.fillText(txtpistas, text1.width*0.99, text1.height*0.95);
		var alturatxt1=text1.offsetTop;
		function video(){
			const video = document.createElement('video');		
			const video2 = document.getElementById('video');
			var superior=document.createElement('canvas');
			var csuperior=superior.getContext('2d');
			var inferior=document.createElement('canvas');
			var cinferior=inferior.getContext('2d');
			var camara=document.getElementById('camara');
			var cam= camara.getContext('2d');
			function stopMediaTracks(stream) {
				stream.getTracks().forEach(track => {
					track.stop();
				});
			}
			if (typeof currentStream !== 'undefined') {
				stopMediaTracks(currentStream);
			}
			const constraints = {
				video: {
					facingMode: 'user'
				},
				audio: false
			};
			navigator.mediaDevices
			.getUserMedia(constraints)
			.then(stream => video.srcObject = stream)
			.then(() => new Promise(resolve => video.onloadedmetadata = resolve))
			.then(
				() => {				
					video2.width=Math.round(text1.width*0.718);
					video2.height=Math.round(video.videoHeight*(video2.width/video.videoWidth));
					inferior.width=text1.width;
					inferior.height=Math.round(images[44].height*(inferior.width/images[44].width));
					superior.width=text1.width;
					superior.height=Math.round(video2.height*1.18);
					camara.width=text1.width;
					camara.height=superior.height+inferior.height;
					var altolibre=$('#juego').height()-text1.height;
					if(camara.height>altolibre){
						factor=altolibre/camara.height;
						video2.width=Math.round(video2.width*factor);
						video2.height=Math.round(video.videoHeight*(video2.width/video.videoWidth));
						inferior.width=Math.round(inferior.width*factor);
						inferior.height=Math.round(inferior.height*factor);
						superior.width=Math.round(superior.width*factor);
						superior.height=Math.round(video2.height*1.18);
						camara.width=Math.round(camara.width*factor);
						camara.height=superior.height+inferior.height;
					}
					csuperior.drawImage(images[43], 0, 0, superior.width, superior.height);
					cinferior.drawImage(images[44], 0, 0, inferior.width, inferior.height);
					//$('#video').css('top', camara.offsetTop+camara.height*0.114);
					$('#video').css('top', Math.round(camara.offsetTop+camara.height-video2.height-inferior.height));
					$('#video').css('left', Math.round(camara.offsetLeft+camara.width*0.1));
					cam.drawImage(superior, 0, 0);
					cam.drawImage(inferior, 0, superior.height);;
					}
			)
			.then(stream=>{
				video2.srcObject=video.srcObject
				$('#tfoto').click(tomarfoto);
				$('#ofoto').click(function(){
					nofoto(1);
				});
				$('#rfoto').click(repetirfoto);
				$('#gfoto').click(guardarfoto);								
				function tomarfoto(){
					var cuenta=document.getElementById('cuenta');
					cuenta.width=$('#video').width();
					cuenta.height=$('#video').height();
					$('#cuenta').css('top', video2.offsetTop);
					var numero=cuenta.getContext('2d');
					var fuente=cuenta.height*0.35;
					numero.font=fuente+'px opsanscon';
					numero.fillStyle = "yellow";
					numero.textAlign = "center";
					numero.fillText('5', cuenta.width*0.5, cuenta.height*0.5);
					setTimeout(function(){
						numero.clearRect(0, 0, cuenta.width, cuenta.height);
						numero.fillText('4', cuenta.width*0.5, cuenta.height*0.5);
					},1000);
					setTimeout(function(){
						numero.clearRect(0, 0, cuenta.width, cuenta.height);
						numero.fillText('3', cuenta.width*0.5, cuenta.height*0.5);
					},2000);
					setTimeout(function(){
						numero.clearRect(0, 0, cuenta.width, cuenta.height);
						numero.fillText('2', cuenta.width*0.5, cuenta.height*0.5);
					},3000);
					setTimeout(function(){
						numero.clearRect(0, 0, cuenta.width, cuenta.height);
						numero.fillText('1', cuenta.width*0.5, cuenta.height*0.5);
					},4000);
					setTimeout(function(){
						numero.clearRect(0, 0, cuenta.width, cuenta.height);
						video2.pause();
						$('.fot1').addClass('none');
						$('.fot2').removeClass('none');
					},5000);
				}
				function repetirfoto(){
					video2.play();
					$('.fot1').removeClass('none');
					$('.fot2').addClass('none');
				}
				function guardarfoto(){
					var fotografia=document.getElementById('fotografia');
					fotografia.width=$('#vertical').width();
					fotografia.height=$('#vertical').height();
					var fot=fotografia.getContext('2d');
					fot.drawImage(images[42], (fotografia.width-(images[42].width*fotografia.height/images[42].height))/2, 0, images[42].width*fotografia.height/images[42].height, fotografia.height);
					fot.fillStyle="white";
					fot.globalAlpha=0.5;
					fot.fillRect(0,0,fotografia.width,fotografia.height);
					fot.globalAlpha=1;
					fot.drawImage(text1, text1.offsetLeft, text1.offsetTop+fotografia.height*0.03, text1.width, text1.height);
					fot.drawImage(video2, video2.offsetLeft, video2.offsetTop+fotografia.height*0.03, video2.width,video2.height);
					fot.drawImage(camara, camara.offsetLeft, camara.offsetTop+fotografia.height*0.03, camara.width, camara.height);
					video2.srcObject.getTracks()[0].stop();
					const dataURL = fotografia.toDataURL();
	  				const enlaceDescarga = document.createElement('a');
	 				enlaceDescarga.href = dataURL;
	 				enlaceDescarga.download = 'bodaMyK.png';
					document.body.appendChild(enlaceDescarga);				  
					enlaceDescarga.click();
					document.body.removeChild(enlaceDescarga);
					nofoto(2);
				}
			})
			.catch(error => {
				nofoto(0);
			});
			function nofoto(nfoto){
				if(nfoto>0){
					video.srcObject.getTracks()[0].stop();
					video2.srcObject.getTracks()[0].stop();
				}
				if(nfoto==2){
					gameover(1);
				}
				else{
					gameover(0);
				}
			}
		}
		video();
	}
}
//Añadir pantalla finalísima
function gameover(nfoto){
	$('#p9').addClass('none').removeClass('flex');
	$('#respuesta').addClass('none').removeClass('flex');
	$('#p10').addClass('flex').removeClass('none');
	var game=document.getElementById('game');
	game.width=$('#juego').width();
	game.height=$('#juego').height();
	var cgame=game.getContext('2d');
	var fuente=game.width*0.2;
	cgame.font=fuente+'px opsanscon';
	cgame.fillStyle = "yellow";
	cgame.strokeStyle="black";
	cgame.textAlign = "center";
	cgame.lineWidth = 2;
	cgame.fillText('GAME OVER', game.width*0.5, game.height*0.5);
	cgame.strokeText('GAME OVER', game.width*0.5, game.height*0.5);
	setTimeout(function(){
		cgame.fillText('You win', game.width*0.5, game.height*0.7);
		cgame.strokeText('You win', game.width*0.5, game.height*0.7);
	},1000);
	if(nfoto==1){
		setTimeout(function(){
			var fuente=game.width*0.04;
			cgame.font=fuente+'px opsanscon';
			cgame.textAlign = "center";
			var texto='Recordad compartir la foto con Marta, Kinos y quién queráis';
			var m=cgame.measureText(texto);
			cgame.fillStyle = "black";
			cgame.fillRect((game.width-m.width)/2, game.height*0.8, m.width, game.width*0.05);
			cgame.fillStyle = "yellow";
			cgame.textBaseline = "top";
			cgame.fillText(texto, game.width*0.5, game.height*0.805);
		},1500);
	}
}
//ready
$(document).ready(function(){
	orientacion();
});
