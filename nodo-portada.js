const PLANTILLA_PC = "<div style=\"overflow: hidden; background: #FFFFFF; color: #0F1420; font-family: 'Schibsted Grotesk', sans-serif\">\n<div class=\"vidrio\" style=\"position: relative; margin: 0 12px; height: {{ altoVentana }}; box-sizing: border-box; border: 8px solid #2B3038; border-radius: 10px; background: #1B2029; overflow: hidden; color: #FFFFFF; box-shadow: 0 0 0 1px #14171C\">\n<sc-for list=\"{{ fondos }}\" as=\"b\" hint-placeholder-count=\"6\">\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; background: {{ b.img }}; opacity: {{ b.op }}; transition: opacity 0.6s\"><\/div>\n<\/sc-for>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; background: {{ velo }}\"><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; top: 0; bottom: 0; left: {{ xMontante }}; width: 7px; display: {{ verMontante }}; background: linear-gradient(90deg, #171A20, #3A414C 45%, #20242B); box-shadow: 0 0 14px rgba(0,0,0,0.35)\"><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(190,215,255,0.16) 0%, rgba(190,215,255,0) 24%), linear-gradient(116deg, rgba(255,255,255,0) 44%, rgba(255,255,255,0.16) 44.2%, rgba(255,255,255,0.07) 54%, rgba(255,255,255,0) 54.2%, rgba(255,255,255,0) 57%, rgba(255,255,255,0.12) 57.2%, rgba(255,255,255,0.05) 60%, rgba(255,255,255,0) 60.2%)\"><\/div>\n<div style=\"position: relative; max-width: 1500px; margin: 0 auto; display: flex; flex-direction: {{ direccion }}; height: 100%\">\n<section style=\"position: relative; z-index: 2; width: {{ anchoTexto }}; flex-shrink: 0; box-sizing: border-box; padding: {{ rellenoTexto }}; display: flex; flex-direction: column; justify-content: center\">\n<div style=\"display: flex; flex-direction: column; align-items: {{ alinea }}; text-align: {{ texto }}; gap: {{ salto }}; zoom: {{ zoomTexto }}\">\n<h1 style=\"margin: 0; font-size: {{ titular }}; line-height: 1.02; letter-spacing: -0.03em; font-weight: 800; text-shadow: 0 2px 18px rgba(0,0,0,0.45)\">Tu cliente <span style=\"display: {{ corte }}\"><br><\/span>escribe. <br>La cita queda <span style=\"display: {{ corte }}\"><br><\/span>apuntada. <span style=\"display: block; margin-top: 16px; font-size: {{ segunda }}; line-height: 1.3; letter-spacing: -0.01em; font-weight: 700; text-wrap: balance\">Chatbot y recepcionista virtual para negocios de Alzira y la Ribera Alta<\/span><\/h1>\n<p style=\"margin: 0; max-width: {{ anchoParrafo }}; font-size: 17px; line-height: 1.45; color: rgba(255,255,255,0.94); text-shadow: 0 1px 8px rgba(0,0,0,0.55)\">Y una secretaria virtual con IA que automatiza tus tareas repetitivas. También en Valencia.<\/p>\n<div style=\"display: flex; flex-wrap: wrap; justify-content: {{ alinea }}; align-items: center; gap: 12px 22px; margin-top: 4px\">\n<a href=\"#demo\" style=\"display: flex; align-items: center; height: 54px; padding: 0 28px; border-radius: 27px; background: #6330D1; color: #FFFFFF; font-weight: 700; font-size: 17px; box-shadow: 0 0 0 1.5px rgba(255,255,255,0.35), 0 12px 28px rgba(0,0,0,0.40)\">Probar la demo<\/a>\n<a href=\"#contacto\" style=\"display: flex; align-items: center; font-weight: 700; font-size: 16px; border-bottom: 2px solid #FFFFFF; min-height: 30px\">Quiero uno para mi negocio<\/a>\n<\/div>\n<p style=\"margin: 0; max-width: {{ anchoPrecio }}; font-size: 15px; line-height: 1.5; color: rgba(255,255,255,0.84); text-shadow: 0 1px 8px rgba(0,0,0,0.6)\">Desde <strong style=\"color: #FFFFFF\">95&nbsp;€ al mes<\/strong> (IVA incluido), más configuración inicial de 299&nbsp;€ (IVA incluido). Sin permanencia.<\/p>\n<div style=\"margin-top: {{ aireSectores }}\">\n<div style=\"font-size: 15px; font-weight: 700; margin-bottom: 4px; text-shadow: 0 1px 8px rgba(0,0,0,0.6)\">Míralo con tu negocio<\/div>\n<div role=\"group\" aria-label=\"Tipo de negocio\" style=\"display: grid; grid-template-columns: repeat({{ columnas }}, max-content); justify-content: {{ alinea }}; gap: 0 22px\">\n<sc-for list=\"{{ sectores }}\" as=\"s\" hint-placeholder-count=\"6\">\n<button type=\"button\" onClick=\"{{ s.pick }}\" aria-pressed=\"{{ s.on }}\" style=\"height: 44px; padding: 0; border: 0; border-bottom: 4px solid {{ s.raya }}; background: transparent; color: {{ s.tinta }}; font-size: 15.5px; font-weight: {{ s.peso }}; text-align: {{ texto }}; text-shadow: 0 1px 8px rgba(0,0,0,0.6)\">{{ s.nombre }}<\/button>\n<\/sc-for>\n<\/div><\/div>\n<a href=\"#asistente\" style=\"display: flex; align-items: center; gap: 8px; margin-top: {{ aireDudas }}; min-height: 36px; font-size: 15px; text-shadow: 0 1px 8px rgba(0,0,0,0.6)\"><img src=\"img/nodobots-asistente.png\" alt=\"\" style=\"width: 30px; height: 30px\">¿Dudas? Pregunta a nuestro asistente<\/a>\n<\/div>\n<\/section>\n<section aria-label=\"Ejemplo: del mensaje a la cita\" style=\"position: relative; flex: 1; min-width: 0; min-height: 0; color: #0F1420\">\n<div style=\"position: absolute; left: 50%; top: {{ arriba }}; width: 720px; height: 774px; margin-left: -360px; transform: scale({{ zoom }}); transform-origin: 50% 0\">\n<div aria-hidden=\"true\" style=\"position: absolute; left: -60px; top: -60px; width: 840px; height: 840px; background: {{ luz }}; transition: background 0.5s\"><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; left: -8px; top: 672px; width: 460px; height: 96px\">\n<div style=\"position: absolute; left: -30px; right: -30px; bottom: -22px; height: 56px; border-radius: 50%; background: radial-gradient(closest-side, rgba(5,8,14,0.55), rgba(5,8,14,0))\"><\/div>\n<div style=\"position: absolute; left: 0; right: 0; top: 36px; height: 60px; border-radius: 50%; background: linear-gradient(90deg, #8C929C, #E9E8E4 45%, #7E848F)\"><\/div>\n<div style=\"position: absolute; left: 0; right: 0; top: 30px; height: 36px; background: linear-gradient(90deg, #8C929C, #E9E8E4 45%, #7E848F)\"><\/div>\n<div style=\"position: absolute; left: 0; right: 0; top: 0; height: 60px; box-sizing: border-box; border-radius: 50%; background: radial-gradient(closest-side, #FFFFFF 30%, #E2E1DD); border: 3px solid {{ color }}; box-shadow: 0 0 26px 3px {{ color }}; transition: border-color 0.5s, box-shadow 0.5s\"><\/div>\n<div style=\"position: absolute; left: 22%; right: 22%; top: 21px; height: 18px; border-radius: 50%; background: radial-gradient(closest-side, rgba(5,8,14,0.45), rgba(5,8,14,0))\"><\/div>\n<\/div>\n<div style=\"position: absolute; left: 52px; top: 10px; width: 336px; height: 692px; perspective: 1600px\">\n<div style=\"position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: rotateY(-11deg)\">\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-14px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-13px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #B9BEC7; transform: translateZ(-12px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-11px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-10px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-9px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #B9BEC7; transform: translateZ(-8px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-7px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-6px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-5px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #B9BEC7; transform: translateZ(-4px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-3px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-2px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-1px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; right: -3px; top: 150px; width: 5px; height: 92px; border-radius: 3px; background: #7D838F; transform: translateZ(-7px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; right: -3px; top: 262px; width: 5px; height: 54px; border-radius: 3px; background: #7D838F; transform: translateZ(-7px)\"><\/div>\n<div style=\"position: absolute; inset: 0; box-sizing: border-box; padding: 4px; border-radius: 54px; background: linear-gradient(145deg, #F4F5F7 0%, #A4AAB5 18%, #E9EBEF 42%, #8B919C 68%, #D5D8DE 100%); transform: translateZ(0.5px)\">\n<div style=\"width: 100%; height: 100%; box-sizing: border-box; padding: 9px; border-radius: 50px; background: #07090D\">\n<div style=\"position: relative; width: 100%; height: 100%; border-radius: 41px; background: #FFFFFF; overflow: hidden; display: flex; flex-direction: column\">\n<div style=\"height: 42px; flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 26px; font-size: 14px; font-weight: 700\"><span>22:14<\/span>\n<svg width=\"44\" height=\"12\" viewBox=\"0 0 44 12\" aria-hidden=\"true\" fill=\"#0F1420\"><rect x=\"0\" y=\"8\" width=\"3\" height=\"4\" rx=\"1\"><\/rect><rect x=\"5\" y=\"5\" width=\"3\" height=\"7\" rx=\"1\"><\/rect><rect x=\"10\" y=\"2\" width=\"3\" height=\"10\" rx=\"1\"><\/rect><rect x=\"21\" y=\"1\" width=\"19\" height=\"10\" rx=\"3\" fill=\"none\" stroke=\"#0F1420\" stroke-width=\"1.2\"><\/rect><rect x=\"23\" y=\"3\" width=\"12\" height=\"6\" rx=\"1.5\"><\/rect><rect x=\"41.5\" y=\"4\" width=\"2\" height=\"4\" rx=\"1\"><\/rect><\/svg><\/div>\n<span aria-hidden=\"true\" style=\"position: absolute; left: 50%; top: 13px; width: 17px; height: 17px; margin-left: -8px; border-radius: 50%; background: radial-gradient(circle at 38% 35%, #31405E 0, #0B0F18 38%, #05070A 100%)\"><\/span>\n<div style=\"flex-shrink: 0; display: flex; align-items: center; gap: 11px; padding: 8px 16px 12px; border-bottom: 1px solid #E8EAEE\">\n<span style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; background: {{ avatar }}; color: #FFFFFF; font-weight: 800; font-size: 19px; display: flex; align-items: center; justify-content: center\">{{ inicial }}<\/span>\n<div><div style=\"font-weight: 800; font-size: 16px; line-height: 1.2\">{{ negocio }}<\/div><div style=\"font-size: 13px; color: #565E6D\">Asistente de ejemplo<\/div><\/div>\n<\/div>\n<div style=\"flex: 1; min-height: 0; padding: 12px 12px 2px; display: flex; flex-direction: column; justify-content: flex-end; gap: 9px; background: #F5F6F8\">\n<div style=\"align-self: center; padding: 3px 12px; border-radius: 10px; background: #E9EBEF; color: #565E6D; font-size: 12px; font-weight: 600\">Hoy<\/div>\n<sc-for list=\"{{ mensajes }}\" as=\"m\" hint-placeholder-count=\"4\">\n<div style=\"position: relative; align-self: {{ m.lado }}; max-width: 86%\">\n<div style=\"padding: 9px 13px 6px; border-radius: {{ m.esquina }}; background: {{ m.fondo }}; color: {{ m.tinta }}; font-size: 15px; line-height: 1.34; box-shadow: 0 1px 3px rgba(15,20,32,0.10); opacity: {{ m.op }}; transform: translateY({{ m.y }}); transition: opacity 0.35s, transform 0.35s\">{{ m.texto }}<div style=\"font-size: 11px; text-align: right; color: {{ m.hora }}\">{{ m.t }}<\/div><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; left: 0; top: 0; display: {{ m.puntos }}; gap: 5px; padding: 14px 15px; border-radius: 18px 18px 18px 5px; background: #FFFFFF; box-shadow: 0 1px 3px rgba(15,20,32,0.10)\"><span style=\"width: 7px; height: 7px; border-radius: 50%; background: #565E6D; animation: punto 1s infinite\"><\/span><span style=\"width: 7px; height: 7px; border-radius: 50%; background: #565E6D; animation: punto 1s 0.18s infinite\"><\/span><span style=\"width: 7px; height: 7px; border-radius: 50%; background: #565E6D; animation: punto 1s 0.36s infinite\"><\/span><\/div>\n<\/div>\n<\/sc-for>\n<\/div>\n<div style=\"flex-shrink: 0; display: flex; gap: 8px; align-items: center; padding: 10px 14px 18px; background: #F5F6F8\"><span style=\"flex: 1; padding: 10px 15px; border-radius: 22px; background: #FFFFFF; border: 1px solid #DDE0E6; font-size: 14px; color: #565E6D\">Escribe un mensaje<\/span><span style=\"width: 40px; height: 40px; border-radius: 50%; background: {{ fuerte }}; display: flex; align-items: center; justify-content: center\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 3 3 10.5l7.5 3L13.5 21z\"><\/path><\/svg><\/span><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; pointer-events: none; background: linear-gradient(112deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 22%, rgba(255,255,255,0) 22.4%)\"><\/div>\n<\/div><\/div><\/div><\/div><\/div>\n<div style=\"position: absolute; left: 372px; top: 218px; width: 330px; z-index: 3; border-radius: 22px; background: #FFFFFF; box-shadow: 0 2px 6px rgba(15,20,32,0.08), 0 34px 70px rgba(15,20,32,0.22)\">\n<div style=\"box-sizing: border-box; height: 124px; padding: 0 18px 12px; border-radius: 22px 22px 0 0; background: {{ cabecera }}; color: #FFFFFF; display: flex; flex-direction: column; justify-content: flex-end\">\n<div style=\"font-size: 27px; font-weight: 800; line-height: 1.1\">Mañana<\/div><div style=\"font-size: 14px\">Agenda de {{ negocio }}<\/div><\/div>\n<div style=\"padding-bottom: 12px\">\n<sc-for list=\"{{ agenda }}\" as=\"f\" hint-placeholder-count=\"7\">\n<div style=\"position: relative; z-index: {{ f.z }}; height: 46px; box-sizing: border-box; display: flex; align-items: center; padding: 0 12px 0 18px\">\n<span style=\"width: 56px; flex-shrink: 0; font-size: 14.5px; font-weight: 600; color: #565E6D\">{{ f.hora }}<\/span>\n<span style=\"flex: 1; box-sizing: border-box; height: 38px; display: flex; align-items: center; padding: 0 12px; border-radius: 11px; background: {{ f.fondo }}; border: {{ f.borde }}; color: {{ f.tinta }}; font-size: 15px; font-weight: 500\">{{ f.texto }}<\/span>\n<div style=\"position: absolute; left: 74px; right: 12px; top: 4px; height: 38px; display: {{ f.chip }}; transform: translateX({{ f.x }}); transition: {{ f.mx }}\">\n<div style=\"flex: 1; display: flex; transform: translateY({{ f.y }}); transition: {{ f.my }}\">\n<div style=\"flex: 1; display: flex; align-items: center; gap: 8px; padding: 0 12px; border-radius: 11px; background: {{ fuerte }}; color: #FFFFFF; font-size: 15px; font-weight: 700; white-space: nowrap; opacity: {{ f.op }}; transform: scale({{ f.escala }}); box-shadow: {{ f.sombra }}; transition: opacity 0.3s, transform 0.3s, box-shadow 0.3s\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m4 12.5 5.2 5.2L20 6.8\"><\/path><\/svg><span style=\"flex: 1\">{{ f.corto }}<\/span><span style=\"font-size: 12.5px; font-weight: 600\">Nueva<\/span><\/div>\n<\/div><\/div>\n<\/div>\n<\/sc-for>\n<\/div><\/div>\n<div style=\"position: absolute; left: 398px; top: 112px; width: 304px; z-index: 6; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 13px 16px; border-radius: 18px; background: rgba(255,255,255,0.96); box-shadow: 0 2px 6px rgba(15,20,32,0.08), 0 22px 44px rgba(15,20,32,0.18); opacity: {{ avisoOp }}; transform: translateY({{ avisoY }}); transition: opacity 0.4s, transform 0.4s\">\n<span style=\"width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; background: {{ fuerte }}; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"3\"><\/rect><path d=\"M8 3v4M16 3v4M4 10h16m-11 4.5 2.2 2.2 4-4\"><\/path><\/svg><\/span>\n<div><div style=\"font-size: 15px; font-weight: 800\">Apuntado en tu agenda<\/div><div style=\"font-size: 14px; color: #3E4657\">{{ detalle }}<\/div><\/div><\/div>\n<\/div>\n<\/section>\n<\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: 8; pointer-events: none; background: linear-gradient(116deg, rgba(255,255,255,0) 62%, rgba(255,255,255,0.10) 74%, rgba(255,255,255,0.02) 84%, rgba(255,255,255,0) 84.2%, rgba(255,255,255,0) 87%, rgba(255,255,255,0.09) 87.2%, rgba(255,255,255,0.03) 91%, rgba(255,255,255,0) 91.2%); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.45), inset 0 0 46px rgba(0,0,0,0.30)\"><\/div>\n<\/div>\n<div aria-hidden=\"true\" style=\"height: 14px; margin: 0 4px; border-radius: 0 0 7px 7px; background: linear-gradient(180deg, #F1EEE8, #C4BFB5); box-shadow: 0 5px 10px rgba(15,20,32,0.18)\"><\/div>\n<\/div>";
const PLANTILLA_MV = "<div style=\"width: 100%; max-width: 430px; margin: 0 auto; background: #FFFFFF; color: #0F1420; font-family: 'Schibsted Grotesk', sans-serif; overflow: hidden\">\n<div class=\"vidrio\" style=\"position: relative; margin: 0 7px; border: 6px solid #2B3038; border-radius: 10px; background: #1B2029; overflow: hidden; color: #FFFFFF; box-shadow: 0 0 0 1px #14171C\">\n<sc-for list=\"{{ fondos }}\" as=\"b\" hint-placeholder-count=\"6\">\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; background: {{ b.img }}; opacity: {{ b.op }}; transition: opacity 0.6s\"><\/div>\n<\/sc-for>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; background: linear-gradient(180deg, rgba(9,13,22,0.88) 0px, rgba(9,13,22,0.80) 340px, rgba(9,13,22,0.22) 540px, rgba(9,13,22,0.08) 100%)\"><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(190,215,255,0.16) 0%, rgba(190,215,255,0) 24%), linear-gradient(116deg, rgba(255,255,255,0) 44%, rgba(255,255,255,0.16) 44.2%, rgba(255,255,255,0.07) 54%, rgba(255,255,255,0) 54.2%, rgba(255,255,255,0) 57%, rgba(255,255,255,0.12) 57.2%, rgba(255,255,255,0.05) 60%, rgba(255,255,255,0) 60.2%)\"><\/div>\n<section style=\"position: relative; padding: 22px 16px 0; display: flex; flex-direction: column; gap: 14px\">\n<h1 style=\"margin: 0; font-size: min(36px, 9.2vw); line-height: 1.04; letter-spacing: -0.03em; font-weight: 800; text-shadow: 0 2px 18px rgba(0,0,0,0.45)\">Tu cliente escribe. <br>La cita queda apuntada. <span style=\"display: block; margin-top: 12px; font-size: 18px; line-height: 1.28; letter-spacing: -0.01em; font-weight: 700; text-wrap: balance\">Chatbot y recepcionista virtual para negocios de Alzira y la Ribera Alta<\/span><\/h1>\n<p style=\"margin: 0; font-size: 15.5px; line-height: 1.4; color: rgba(255,255,255,0.94); text-shadow: 0 1px 8px rgba(0,0,0,0.55)\">Y una secretaria virtual con IA que automatiza tus tareas repetitivas. También en Valencia.<\/p>\n<a href=\"#demo\" style=\"display: flex; align-items: center; justify-content: center; height: 54px; border-radius: 27px; background: #6330D1; color: #FFFFFF; font-weight: 700; font-size: 17px; box-shadow: 0 0 0 1.5px rgba(255,255,255,0.35), 0 12px 28px rgba(0,0,0,0.40)\">Probar la demo<\/a>\n<\/section>\n<div role=\"group\" aria-label=\"Tipo de negocio\" class=\"tira\" style=\"position: relative; display: flex; gap: 22px; overflow-x: auto; padding: 12px 16px 4px\">\n<sc-for list=\"{{ sectores }}\" as=\"s\" hint-placeholder-count=\"6\">\n<button type=\"button\" onClick=\"{{ s.pick }}\" aria-pressed=\"{{ s.on }}\" style=\"flex-shrink: 0; height: 44px; padding: 0; border: 0; border-bottom: 4px solid {{ s.raya }}; background: transparent; color: {{ s.tinta }}; font-size: 15.5px; font-weight: {{ s.peso }}; text-shadow: 0 1px 8px rgba(0,0,0,0.6)\">{{ s.nombre }}<\/button>\n<\/sc-for>\n<\/div>\n<section aria-label=\"Ejemplo: del mensaje a la cita\" style=\"position: relative; height: {{ altoEscena }}; color: #0F1420\">\n<div style=\"position: absolute; left: 50%; top: 0; width: 390px; height: 1128px; margin-left: -195px; transform: scale({{ zoom }}); transform-origin: 50% 0\">\n<div aria-hidden=\"true\" style=\"position: absolute; left: -125px; top: 20px; width: 640px; height: 900px; background: {{ luz }}; transition: background 0.5s\"><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; left: 14px; top: 1038px; width: 362px; height: 74px\">\n<div style=\"position: absolute; left: -30px; right: -30px; bottom: -22px; height: 56px; border-radius: 50%; background: radial-gradient(closest-side, rgba(5,8,14,0.55), rgba(5,8,14,0))\"><\/div>\n<div style=\"position: absolute; left: 0; right: 0; top: 24px; height: 50px; border-radius: 50%; background: linear-gradient(90deg, #8C929C, #E9E8E4 45%, #7E848F)\"><\/div>\n<div style=\"position: absolute; left: 0; right: 0; top: 25px; height: 24px; background: linear-gradient(90deg, #8C929C, #E9E8E4 45%, #7E848F)\"><\/div>\n<div style=\"position: absolute; left: 0; right: 0; top: 0; height: 50px; box-sizing: border-box; border-radius: 50%; background: radial-gradient(closest-side, #FFFFFF 30%, #E2E1DD); border: 3px solid {{ color }}; box-shadow: 0 0 26px 3px {{ color }}; transition: border-color 0.5s, box-shadow 0.5s\"><\/div>\n<div style=\"position: absolute; left: 22%; right: 22%; top: 16px; height: 18px; border-radius: 50%; background: radial-gradient(closest-side, rgba(5,8,14,0.45), rgba(5,8,14,0))\"><\/div>\n<\/div>\n<div style=\"position: absolute; left: 34px; top: 44px; width: 322px; height: 650px; perspective: 1600px\">\n<div style=\"position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: rotateY(-5deg)\">\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-14px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-13px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #B9BEC7; transform: translateZ(-12px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-11px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-10px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-9px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #B9BEC7; transform: translateZ(-8px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-7px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-6px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-5px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #B9BEC7; transform: translateZ(-4px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-3px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-2px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 54px; background: #9298A3; transform: translateZ(-1px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; right: -3px; top: 150px; width: 5px; height: 92px; border-radius: 3px; background: #7D838F; transform: translateZ(-7px)\"><\/div><div aria-hidden=\"true\" style=\"position: absolute; right: -3px; top: 262px; width: 5px; height: 54px; border-radius: 3px; background: #7D838F; transform: translateZ(-7px)\"><\/div>\n<div style=\"position: absolute; inset: 0; box-sizing: border-box; padding: 4px; border-radius: 54px; background: linear-gradient(145deg, #F4F5F7 0%, #A4AAB5 18%, #E9EBEF 42%, #8B919C 68%, #D5D8DE 100%); transform: translateZ(0.5px)\">\n<div style=\"width: 100%; height: 100%; box-sizing: border-box; padding: 9px; border-radius: 50px; background: #07090D\">\n<div style=\"position: relative; width: 100%; height: 100%; border-radius: 41px; background: #FFFFFF; overflow: hidden; display: flex; flex-direction: column\">\n<div style=\"height: 42px; flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 26px; font-size: 14px; font-weight: 700\"><span>22:14<\/span>\n<svg width=\"44\" height=\"12\" viewBox=\"0 0 44 12\" aria-hidden=\"true\" fill=\"#0F1420\"><rect x=\"0\" y=\"8\" width=\"3\" height=\"4\" rx=\"1\"><\/rect><rect x=\"5\" y=\"5\" width=\"3\" height=\"7\" rx=\"1\"><\/rect><rect x=\"10\" y=\"2\" width=\"3\" height=\"10\" rx=\"1\"><\/rect><rect x=\"21\" y=\"1\" width=\"19\" height=\"10\" rx=\"3\" fill=\"none\" stroke=\"#0F1420\" stroke-width=\"1.2\"><\/rect><rect x=\"23\" y=\"3\" width=\"12\" height=\"6\" rx=\"1.5\"><\/rect><rect x=\"41.5\" y=\"4\" width=\"2\" height=\"4\" rx=\"1\"><\/rect><\/svg><\/div>\n<span aria-hidden=\"true\" style=\"position: absolute; left: 50%; top: 13px; width: 17px; height: 17px; margin-left: -8px; border-radius: 50%; background: radial-gradient(circle at 38% 35%, #31405E 0, #0B0F18 38%, #05070A 100%)\"><\/span>\n<div style=\"flex-shrink: 0; display: flex; align-items: center; gap: 11px; padding: 8px 16px 12px; border-bottom: 1px solid #E8EAEE\">\n<span style=\"width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; background: {{ avatar }}; color: #FFFFFF; font-weight: 800; font-size: 19px; display: flex; align-items: center; justify-content: center\">{{ inicial }}<\/span>\n<div><div style=\"font-weight: 800; font-size: 16px; line-height: 1.2\">{{ negocio }}<\/div><div style=\"font-size: 13px; color: #565E6D\">Asistente de ejemplo<\/div><\/div>\n<\/div>\n<div style=\"flex: 1; min-height: 0; padding: 12px 12px 2px; display: flex; flex-direction: column; justify-content: flex-end; gap: 9px; background: #F5F6F8\">\n<div style=\"align-self: center; padding: 3px 12px; border-radius: 10px; background: #E9EBEF; color: #565E6D; font-size: 12px; font-weight: 600\">Hoy<\/div>\n<sc-for list=\"{{ mensajes }}\" as=\"m\" hint-placeholder-count=\"4\">\n<div style=\"position: relative; align-self: {{ m.lado }}; max-width: 86%\">\n<div style=\"padding: 9px 13px 6px; border-radius: {{ m.esquina }}; background: {{ m.fondo }}; color: {{ m.tinta }}; font-size: 15px; line-height: 1.34; box-shadow: 0 1px 3px rgba(15,20,32,0.10); opacity: {{ m.op }}; transform: translateY({{ m.y }}); transition: opacity 0.35s, transform 0.35s\">{{ m.texto }}<div style=\"font-size: 11px; text-align: right; color: {{ m.hora }}\">{{ m.t }}<\/div><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; left: 0; top: 0; display: {{ m.puntos }}; gap: 5px; padding: 14px 15px; border-radius: 18px 18px 18px 5px; background: #FFFFFF; box-shadow: 0 1px 3px rgba(15,20,32,0.10)\"><span style=\"width: 7px; height: 7px; border-radius: 50%; background: #565E6D; animation: punto 1s infinite\"><\/span><span style=\"width: 7px; height: 7px; border-radius: 50%; background: #565E6D; animation: punto 1s 0.18s infinite\"><\/span><span style=\"width: 7px; height: 7px; border-radius: 50%; background: #565E6D; animation: punto 1s 0.36s infinite\"><\/span><\/div>\n<\/div>\n<\/sc-for>\n<\/div>\n<div style=\"flex-shrink: 0; display: flex; gap: 8px; align-items: center; padding: 10px 14px 18px; background: #F5F6F8\"><span style=\"flex: 1; padding: 10px 15px; border-radius: 22px; background: #FFFFFF; border: 1px solid #DDE0E6; font-size: 14px; color: #565E6D\">Escribe un mensaje<\/span><span style=\"width: 40px; height: 40px; border-radius: 50%; background: {{ fuerte }}; display: flex; align-items: center; justify-content: center\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 3 3 10.5l7.5 3L13.5 21z\"><\/path><\/svg><\/span><\/div>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; pointer-events: none; background: linear-gradient(112deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 22%, rgba(255,255,255,0) 22.4%)\"><\/div>\n<\/div><\/div><\/div><\/div><\/div>\n<div style=\"position: absolute; left: 22px; top: 630px; width: 346px; z-index: 3; border-radius: 22px; background: #FFFFFF; box-shadow: 0 2px 6px rgba(15,20,32,0.08), 0 34px 70px rgba(15,20,32,0.22)\">\n<div style=\"box-sizing: border-box; height: 118px; padding: 0 18px 12px; border-radius: 22px 22px 0 0; background: {{ cabecera }}; color: #FFFFFF; display: flex; flex-direction: column; justify-content: flex-end\">\n<div style=\"font-size: 27px; font-weight: 800; line-height: 1.1\">Mañana<\/div><div style=\"font-size: 14px\">Agenda de {{ negocio }}<\/div><\/div>\n<div style=\"padding-bottom: 12px\">\n<sc-for list=\"{{ agenda }}\" as=\"f\" hint-placeholder-count=\"7\">\n<div style=\"position: relative; z-index: {{ f.z }}; height: 44px; box-sizing: border-box; display: flex; align-items: center; padding: 0 12px 0 18px\">\n<span style=\"width: 56px; flex-shrink: 0; font-size: 14.5px; font-weight: 600; color: #565E6D\">{{ f.hora }}<\/span>\n<span style=\"flex: 1; box-sizing: border-box; height: 36px; display: flex; align-items: center; padding: 0 12px; border-radius: 11px; background: {{ f.fondo }}; border: {{ f.borde }}; color: {{ f.tinta }}; font-size: 15px; font-weight: 500\">{{ f.texto }}<\/span>\n<div style=\"position: absolute; left: 74px; right: 12px; top: 4px; height: 36px; display: {{ f.chip }}; transform: translateX({{ f.x }}); transition: {{ f.mx }}\">\n<div style=\"flex: 1; display: flex; transform: translateY({{ f.y }}); transition: {{ f.my }}\">\n<div style=\"flex: 1; display: flex; align-items: center; gap: 8px; padding: 0 12px; border-radius: 11px; background: {{ fuerte }}; color: #FFFFFF; font-size: 15px; font-weight: 700; white-space: nowrap; opacity: {{ f.op }}; transform: scale({{ f.escala }}); box-shadow: {{ f.sombra }}; transition: opacity 0.3s, transform 0.3s, box-shadow 0.3s\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m4 12.5 5.2 5.2L20 6.8\"><\/path><\/svg><span style=\"flex: 1\">{{ f.corto }}<\/span><span style=\"font-size: 12.5px; font-weight: 600\">Nueva<\/span><\/div>\n<\/div><\/div>\n<\/div>\n<\/sc-for>\n<\/div><\/div>\n<div style=\"position: absolute; left: 22px; top: 8px; width: 346px; z-index: 6; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 13px 16px; border-radius: 18px; background: rgba(255,255,255,0.96); box-shadow: 0 2px 6px rgba(15,20,32,0.08), 0 22px 44px rgba(15,20,32,0.18); opacity: {{ avisoOp }}; transform: translateY({{ avisoY }}); transition: opacity 0.4s, transform 0.4s\">\n<span style=\"width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; background: {{ fuerte }}; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"3\"><\/rect><path d=\"M8 3v4M16 3v4M4 10h16m-11 4.5 2.2 2.2 4-4\"><\/path><\/svg><\/span>\n<div><div style=\"font-size: 15px; font-weight: 800\">Apuntado en tu agenda<\/div><div style=\"font-size: 14px; color: #3E4657\">{{ detalle }}<\/div><\/div><\/div>\n<\/div>\n<\/section>\n<div aria-hidden=\"true\" style=\"position: absolute; inset: 0; z-index: 8; pointer-events: none; background: linear-gradient(116deg, rgba(255,255,255,0) 62%, rgba(255,255,255,0.10) 74%, rgba(255,255,255,0.02) 84%, rgba(255,255,255,0) 84.2%, rgba(255,255,255,0) 87%, rgba(255,255,255,0.09) 87.2%, rgba(255,255,255,0.03) 91%, rgba(255,255,255,0) 91.2%); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.45), inset 0 0 46px rgba(0,0,0,0.30)\"><\/div>\n<\/div>\n<div aria-hidden=\"true\" style=\"height: 14px; margin: 0 2px; border-radius: 0 0 7px 7px; background: linear-gradient(180deg, #F1EEE8, #C4BFB5); box-shadow: 0 5px 10px rgba(15,20,32,0.18)\"><\/div>\n<section style=\"padding: 20px 20px 28px; display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center\">\n<a href=\"#contacto\" style=\"align-self: stretch; display: flex; align-items: center; justify-content: center; height: 54px; box-sizing: border-box; border-radius: 27px; border: 2px solid #0F1420; font-weight: 700; font-size: 17px\">Quiero uno para mi negocio<\/a>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.5; color: #565E6D\">Desde <strong style=\"color: #0F1420\">95&nbsp;€ al mes<\/strong> (IVA incluido), más configuración inicial de 299&nbsp;€ (IVA incluido). Sin permanencia.<\/p>\n<a href=\"#asistente\" style=\"display: flex; align-items: center; gap: 8px; min-height: 44px; font-size: 15px; color: #3E4657\"><img src=\"img/nodobots-asistente.png\" alt=\"\" style=\"width: 32px; height: 32px\">¿Dudas? Pregunta a nuestro asistente<\/a>\n<\/section>\n<\/div>";
/* Portada de NodoBots: escaparate animado. */
(function () {
  var zona = document.getElementById('portada');
  if (!zona) return;
  var activo = null, plantilla = '', modo = '', clics = [], vistos = {};
  class DCLogic {
    constructor(p) { this.props = p || {}; }
    setState(s) { Object.assign(this.state, s); if (this === activo) pinta(); }
  }
  const PC = (() => { 
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sector: 0, paso: 8, ancho: 1280, alto: 800 };
  }
  componentDidMount() {
    this.medir = () => { const w = window.innerWidth; if (w === this.visto && window.matchMedia('(pointer: coarse)').matches) return; this.visto = w; this.setState({ ancho: w, alto: window.innerHeight }); };
    window.addEventListener('resize', this.medir);
    this.medir();
    this.reproducir(this.state.sector, 0);
  }
  componentWillUnmount() { window.removeEventListener('resize', this.medir); clearTimeout(this.reloj); }
  reproducir(sector, desde) {
    clearTimeout(this.reloj);
    const quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quieto) { this.setState({ sector: sector, paso: 8 }); return; }
    const espera = [500, 800, 900, 900, 900, 700, 450, 950];
    this.setState({ sector: sector, paso: desde });
    const sigue = (p) => {
      if (p >= 8) return;
      this.reloj = setTimeout(() => { this.setState({ paso: p + 1 }); sigue(p + 1); }, espera[p]);
    };
    sigue(desde);
  }
  datos() {
    return [
      { nombre: 'Peluquería', ancho: 'img/portada/peluqueria-ancho.jpg', alto: 'img/portada/peluqueria-alto.jpg', color: '#E11D48', fuerte: '#BE123C', foto: 'img/portada/cab-peluqueria.jpg', negocio: 'Peluquería Demo', nueva: '17:30', corto: 'Corte',
        chat: ['Hola, ¿tenéis hueco mañana para cortarme el pelo?', 'Sí. Mañana quedan libres las 11:30, 16:00 y 17:30. ¿Cuál te va mejor?', 'A las 17:30', 'Apuntado: mañana a las 17:30, corte. Te mando un recordatorio antes.'],
        agenda: [['09:00','Corte y color'],['10:00','Mechas'],['11:30',''],['13:00','Tinte'],['16:00',''],['17:30',''],['19:00','Balayage']] },
      { nombre: 'Restaurante', ancho: 'img/portada/restaurante-ancho.jpg', alto: 'img/portada/restaurante-alto.jpg', color: '#D97706', fuerte: '#A34A08', foto: 'img/portada/cab-restaurante.jpg', negocio: 'Restaurante Demo', nueva: '20:30', corto: 'Mesa para 4',
        chat: ['¿Tenéis mesa para cuatro mañana por la noche?', 'Sí. Tengo libre a las 20:30 y a las 22:00. ¿Cuál prefieres?', 'A las 20:30', 'Reservada: mañana a las 20:30, mesa para 4. Te mando un recordatorio antes.'],
        agenda: [['13:00','Mesa para 2'],['13:30','Mesa para 6'],['14:00','Mesa para 3'],['15:00','Mesa para 2'],['20:30',''],['21:00','Mesa para 8'],['22:00','']] },
      { nombre: 'Fisioterapia', ancho: 'img/portada/fisio-ancho.jpg', alto: 'img/portada/fisio-alto.jpg', color: '#059669', fuerte: '#047857', foto: 'img/portada/cab-fisio.jpg', negocio: 'Clínica Demo', nueva: '10:00', corto: 'Fisioterapia',
        chat: ['Necesito una sesión de fisio, me duele el hombro', 'Mañana hay hueco a las 10:00 y a las 17:00. ¿Cuál te viene bien?', 'A las 10', 'Apuntado: mañana a las 10:00, sesión de fisioterapia (38 €). Te mando un recordatorio antes.'],
        agenda: [['09:00','Valoración'],['10:00',''],['11:00','Masaje'],['12:00','Rehabilitación'],['16:00','Punción seca'],['17:00',''],['18:00','Fisioterapia']] },
      { nombre: 'Estética', ancho: 'img/portada/estetica-ancho.jpg', alto: 'img/portada/estetica-alto.jpg', color: '#8B5CF6', fuerte: '#6D28D9', foto: 'img/portada/cab-estetica.jpg', negocio: 'Estética Demo', nueva: '18:00', corto: 'Manicura',
        chat: ['Quiero hacerme la manicura mañana', 'Mañana quedan las 11:00 y las 18:00. ¿Cuál prefieres?', 'A las 18:00', 'Apuntado: mañana a las 18:00, manicura (desde 15 €). Te mando un recordatorio antes.'],
        agenda: [['09:00','Facial'],['10:00','Depilación'],['11:00',''],['12:00','Pedicura'],['16:00','Masaje'],['18:00',''],['19:00','Depilación']] },
      { nombre: 'Dentista', ancho: 'img/portada/dentista-ancho.jpg', alto: 'img/portada/dentista-alto.jpg', color: '#2563EB', fuerte: '#1D4ED8', foto: 'img/portada/cab-dentista.jpg', negocio: 'Clínica Dental Demo', nueva: '16:30', corto: 'Limpieza',
        chat: ['Hola, quiero hacerme una limpieza', 'Mañana hay hueco a las 09:30 y a las 16:30. ¿Cuál te va mejor?', 'A las 16:30', 'Apuntado: mañana a las 16:30, limpieza (desde 50 €). Te mando un recordatorio antes.'],
        agenda: [['09:30',''],['10:30','Revisión'],['11:30','Empaste'],['12:30','Ortodoncia'],['16:30',''],['17:30','Blanqueamiento'],['18:30','Revisión']] },
      { nombre: 'Lavandería', ancho: 'img/portada/lavanderia-ancho.jpg', alto: 'img/portada/lavanderia-alto.jpg', color: '#0D9488', fuerte: '#0F766E', foto: 'img/portada/cab-lavanderia.jpg', negocio: 'Lavandería Demo', nueva: '17:00', corto: 'Recoger edredón',
        chat: ['¿Podéis recoger un edredón mañana?', 'Sí, vamos a domicilio. Mañana quedan libres las 10:00 y las 17:00.', 'A las 17:00', 'Apuntado: recogida mañana a las 17:00, edredón (desde 12 €). Te mando un recordatorio antes.'],
        agenda: [['09:00','Entrega'],['10:00',''],['11:00','Recogida'],['12:00','Entrega'],['16:00','Recogida'],['17:00',''],['18:00','Entrega']] }
    ];
  }
  medidas() {
    const a = this.state.ancho, h = this.state.alto;
    const vertical = a < 1100 && h > a * 0.92;
    const cab = h < 880 ? 68 : 76;
    const ventana = Math.max(600, h - cab - 20);
    const vidrio = ventana - 16;
    const estrecho = a < 1160;
    const comun = { altoCab: cab + 'px', lado: estrecho ? '24px' : '48px', huecoNav: estrecho ? '18px' : '26px', verNav: a < 900 ? 'none' : 'flex', margenBoton: a < 900 ? 'auto' : (estrecho ? '4px' : '12px'), altoVentana: ventana + 'px' };
    if (vertical) {
      const titular = Math.round(Math.max(34, Math.min(58, (a - 90) / 12.6)));
      const bloque = Math.round(titular * 2.04 + 366 + (a < 700 ? 90 : 0));
      const zoom = Math.max(0.5, Math.min(1.2, (a - 44) / 700, (vidrio - bloque - 6) / 772));
      return Object.assign(comun, { direccion: 'column', anchoTexto: '100%', rellenoTexto: '28px 24px 0', alinea: 'center', texto: 'center', salto: '14px', zoomTexto: 1, titular: titular + 'px', segunda: (a < 700 ? 18 : 21) + 'px', corte: 'none', anchoParrafo: 'none', anchoPrecio: 'none', aireSectores: '4px', aireDudas: '0px', columnas: a < 700 ? 3 : 6, verMontante: 'none', xMontante: '0px',
        velo: 'linear-gradient(180deg, rgba(9,13,22,0.88) 0px, rgba(9,13,22,0.78) ' + (bloque - 50) + 'px, rgba(9,13,22,0.20) ' + (bloque + 130) + 'px, rgba(9,13,22,0.06) 100%)',
        zoom: zoom.toFixed(3), arriba: Math.max(0, Math.round((vidrio - bloque - 772 * zoom) / 2)) + 'px' });
    }
    const texto = Math.min(540, Math.max(390, Math.round(a * 0.38)));
    const hueco = Math.min(a - 40, 1500) - texto;
    const zoom = Math.max(0.62, Math.min(1.3, hueco / 722, Math.max(vidrio / 772, 0.76)));
    const zt = Math.max(0.78, Math.min(1, vidrio / 755));
    const borde = Math.max(0, Math.round((a - 40 - 1500) / 2));
    const x = borde + texto;
    return Object.assign(comun, { direccion: 'row', anchoTexto: texto + 'px', rellenoTexto: '0 0 0 ' + (estrecho ? 28 : 42) + 'px', alinea: 'flex-start', texto: 'left', salto: '18px', zoomTexto: zt.toFixed(3), titular: Math.round(Math.max(42, Math.min(66, a * 0.045))) + 'px', segunda: '21px', corte: 'inline', anchoParrafo: '390px', anchoPrecio: '380px', aireSectores: '10px', aireDudas: '4px', columnas: 3, verMontante: a >= 1200 ? 'block' : 'none', xMontante: (x - 4) + 'px',
      velo: 'linear-gradient(90deg, rgba(9,13,22,0.90) 0px, rgba(9,13,22,0.80) ' + (x - 90) + 'px, rgba(9,13,22,0.42) ' + (x + 30) + 'px, rgba(9,13,22,0.04) ' + (x + 240) + 'px)',
      zoom: zoom.toFixed(3), arriba: Math.max(0, Math.round((vidrio - 772 * zoom) / 2)) + 'px' });
  }
  renderVals() {
    const todos = this.datos();
    const i = this.state.sector;
    const p = this.state.paso;
    const d = todos[i];
    const g = { bx: 200, by: 572, cardL: 372, cardT: 218, head: 124, row: 46, chipC: 196 };
    const horas = ['22:14', '22:14', '22:15', '22:15'];
    const rgb = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16)).join(',');
    return Object.assign(this.medidas(), {
      negocio: d.negocio,
      color: d.color,
      fuerte: d.fuerte,
      luz: 'radial-gradient(closest-side, rgba(' + rgb(d.color) + ',0.20), rgba(' + rgb(d.color) + ',0.07) 55%, rgba(' + rgb(d.color) + ',0) 100%)',
      avatar: d.foto ? 'url(' + d.foto + ') center / cover' : d.fuerte,
      inicial: d.foto ? '' : d.nombre.charAt(0),
      fondos: todos.map((s, n) => ({ img: 'url(' + (s.ancho) + ') center / cover', op: n === i ? 1 : 0 })),
      cabecera: d.foto ? 'linear-gradient(180deg, rgba(10,14,24,0.05) 20%, rgba(10,14,24,0.78) 100%), url(' + d.foto + ') center / cover' : 'linear-gradient(135deg, ' + d.color + ', ' + d.fuerte + ')',
      detalle: 'Mañana a las ' + d.nueva + ': ' + d.corto.toLowerCase(),
      avisoOp: p >= 8 ? 1 : 0,
      avisoY: p >= 8 ? '0px' : '-14px',
      sectores: todos.map((s, n) => ({
        nombre: s.nombre, on: n === i ? 'true' : 'false',
        raya: n === i ? s.color : 'rgba(255,255,255,0.30)', tinta: n === i ? '#FFFFFF' : 'rgba(255,255,255,0.82)', peso: n === i ? 800 : 500,
        pick: () => this.reproducir(n, 5)
      })),
      mensajes: d.chat.map((texto, n) => {
        const bot = n % 2 === 1;
        const visto = p >= [1, 3, 4, 5][n];
        return { texto: texto, t: horas[n], lado: bot ? 'flex-start' : 'flex-end', fondo: bot ? '#FFFFFF' : d.fuerte, tinta: bot ? '#0F1420' : '#FFFFFF', hora: bot ? '#5F6776' : 'rgba(255,255,255,0.85)', esquina: bot ? '18px 18px 18px 5px' : '18px 18px 5px 18px', op: visto ? 1 : 0, y: visto ? '0px' : '8px', puntos: (n === 1 && p === 2) ? 'flex' : 'none' };
      }),
      agenda: d.agenda.map((f, n) => {
        const nueva = f[0] === d.nueva;
        const libre = f[1] === '';
        const sale = nueva && p < 7;
        const dx = g.bx - (g.cardL + g.chipC);
        const dy = g.by - (g.cardT + g.head + (n + 0.5) * g.row);
        return { hora: f[0], texto: libre ? 'Libre' : f[1], corto: d.corto,
          fondo: libre ? '#FFFFFF' : '#F1F2F5', borde: libre ? '1.5px dashed #C3C8D2' : '1.5px solid #F1F2F5', tinta: libre ? '#565E6D' : '#0F1420',
          z: nueva ? 5 : 1,
          chip: nueva ? 'flex' : 'none',
          op: p >= 6 ? 1 : 0,
          x: (sale ? dx : 0) + 'px', y: (sale ? dy : 0) + 'px',
          escala: p === 6 ? 1.08 : 1,
          sombra: p === 6 || p === 7 ? '0 18px 30px rgba(15,20,32,0.30)' : '0 0 0 rgba(15,20,32,0)',
          mx: p >= 7 ? 'transform 0.9s cubic-bezier(0.35, 0, 0.25, 1)' : 'none',
          my: p >= 7 ? 'transform 0.9s cubic-bezier(0.6, 0, 0.2, 1)' : 'none' };
      })
    });
  }
}

    return Component; })();
  const MV = (() => { 
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sector: 0, paso: 8, ancho: 390, alto: 1790 };
  }
  componentDidMount() {
    this.medir = () => this.setState({ ancho: window.innerWidth, alto: window.innerHeight });
    window.addEventListener('resize', this.medir);
    this.medir();
    this.reproducir(this.state.sector, 0);
  }
  componentWillUnmount() { window.removeEventListener('resize', this.medir); clearTimeout(this.reloj); }
  reproducir(sector, desde) {
    clearTimeout(this.reloj);
    const quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quieto) { this.setState({ sector: sector, paso: 8 }); return; }
    const espera = [500, 800, 900, 900, 900, 700, 450, 950];
    this.setState({ sector: sector, paso: desde });
    const sigue = (p) => {
      if (p >= 8) return;
      this.reloj = setTimeout(() => { this.setState({ paso: p + 1 }); sigue(p + 1); }, espera[p]);
    };
    sigue(desde);
  }
  datos() {
    return [
      { nombre: 'Peluquería', ancho: 'img/portada/peluqueria-ancho.jpg', alto: 'img/portada/peluqueria-alto.jpg', color: '#E11D48', fuerte: '#BE123C', foto: 'img/portada/cab-peluqueria.jpg', negocio: 'Peluquería Demo', nueva: '17:30', corto: 'Corte',
        chat: ['Hola, ¿tenéis hueco mañana para cortarme el pelo?', 'Sí. Mañana quedan libres las 11:30, 16:00 y 17:30. ¿Cuál te va mejor?', 'A las 17:30', 'Apuntado: mañana a las 17:30, corte. Te mando un recordatorio antes.'],
        agenda: [['09:00','Corte y color'],['10:00','Mechas'],['11:30',''],['13:00','Tinte'],['16:00',''],['17:30',''],['19:00','Balayage']] },
      { nombre: 'Restaurante', ancho: 'img/portada/restaurante-ancho.jpg', alto: 'img/portada/restaurante-alto.jpg', color: '#D97706', fuerte: '#A34A08', foto: 'img/portada/cab-restaurante.jpg', negocio: 'Restaurante Demo', nueva: '20:30', corto: 'Mesa para 4',
        chat: ['¿Tenéis mesa para cuatro mañana por la noche?', 'Sí. Tengo libre a las 20:30 y a las 22:00. ¿Cuál prefieres?', 'A las 20:30', 'Reservada: mañana a las 20:30, mesa para 4. Te mando un recordatorio antes.'],
        agenda: [['13:00','Mesa para 2'],['13:30','Mesa para 6'],['14:00','Mesa para 3'],['15:00','Mesa para 2'],['20:30',''],['21:00','Mesa para 8'],['22:00','']] },
      { nombre: 'Fisioterapia', ancho: 'img/portada/fisio-ancho.jpg', alto: 'img/portada/fisio-alto.jpg', color: '#059669', fuerte: '#047857', foto: 'img/portada/cab-fisio.jpg', negocio: 'Clínica Demo', nueva: '10:00', corto: 'Fisioterapia',
        chat: ['Necesito una sesión de fisio, me duele el hombro', 'Mañana hay hueco a las 10:00 y a las 17:00. ¿Cuál te viene bien?', 'A las 10', 'Apuntado: mañana a las 10:00, sesión de fisioterapia (38 €). Te mando un recordatorio antes.'],
        agenda: [['09:00','Valoración'],['10:00',''],['11:00','Masaje'],['12:00','Rehabilitación'],['16:00','Punción seca'],['17:00',''],['18:00','Fisioterapia']] },
      { nombre: 'Estética', ancho: 'img/portada/estetica-ancho.jpg', alto: 'img/portada/estetica-alto.jpg', color: '#8B5CF6', fuerte: '#6D28D9', foto: 'img/portada/cab-estetica.jpg', negocio: 'Estética Demo', nueva: '18:00', corto: 'Manicura',
        chat: ['Quiero hacerme la manicura mañana', 'Mañana quedan las 11:00 y las 18:00. ¿Cuál prefieres?', 'A las 18:00', 'Apuntado: mañana a las 18:00, manicura (desde 15 €). Te mando un recordatorio antes.'],
        agenda: [['09:00','Facial'],['10:00','Depilación'],['11:00',''],['12:00','Pedicura'],['16:00','Masaje'],['18:00',''],['19:00','Depilación']] },
      { nombre: 'Dentista', ancho: 'img/portada/dentista-ancho.jpg', alto: 'img/portada/dentista-alto.jpg', color: '#2563EB', fuerte: '#1D4ED8', foto: 'img/portada/cab-dentista.jpg', negocio: 'Clínica Dental Demo', nueva: '16:30', corto: 'Limpieza',
        chat: ['Hola, quiero hacerme una limpieza', 'Mañana hay hueco a las 09:30 y a las 16:30. ¿Cuál te va mejor?', 'A las 16:30', 'Apuntado: mañana a las 16:30, limpieza (desde 50 €). Te mando un recordatorio antes.'],
        agenda: [['09:30',''],['10:30','Revisión'],['11:30','Empaste'],['12:30','Ortodoncia'],['16:30',''],['17:30','Blanqueamiento'],['18:30','Revisión']] },
      { nombre: 'Lavandería', ancho: 'img/portada/lavanderia-ancho.jpg', alto: 'img/portada/lavanderia-alto.jpg', color: '#0D9488', fuerte: '#0F766E', foto: 'img/portada/cab-lavanderia.jpg', negocio: 'Lavandería Demo', nueva: '17:00', corto: 'Recoger edredón',
        chat: ['¿Podéis recoger un edredón mañana?', 'Sí, vamos a domicilio. Mañana quedan libres las 10:00 y las 17:00.', 'A las 17:00', 'Apuntado: recogida mañana a las 17:00, edredón (desde 12 €). Te mando un recordatorio antes.'],
        agenda: [['09:00','Entrega'],['10:00',''],['11:00','Recogida'],['12:00','Entrega'],['16:00','Recogida'],['17:00',''],['18:00','Entrega']] }
    ];
  }
  medidas() {
    const zoom = Math.min(this.state.ancho, 430) / 390;
    return { zoom: zoom.toFixed(3), altoEscena: Math.round(1128 * zoom) + 'px' };
  }
  renderVals() {
    const todos = this.datos();
    const i = this.state.sector;
    const p = this.state.paso;
    const d = todos[i];
    const g = { bx: 170, by: 556, cardL: 22, cardT: 630, head: 118, row: 44, chipC: 204 };
    const horas = ['22:14', '22:14', '22:15', '22:15'];
    const rgb = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16)).join(',');
    return Object.assign(this.medidas(), {
      negocio: d.negocio,
      color: d.color,
      fuerte: d.fuerte,
      luz: 'radial-gradient(closest-side, rgba(' + rgb(d.color) + ',0.20), rgba(' + rgb(d.color) + ',0.07) 55%, rgba(' + rgb(d.color) + ',0) 100%)',
      avatar: d.foto ? 'url(' + d.foto + ') center / cover' : d.fuerte,
      inicial: d.foto ? '' : d.nombre.charAt(0),
      fondos: todos.map((s, n) => ({ img: 'url(' + (s.alto) + ') center / cover', op: n === i ? 1 : 0 })),
      cabecera: d.foto ? 'linear-gradient(180deg, rgba(10,14,24,0.05) 20%, rgba(10,14,24,0.78) 100%), url(' + d.foto + ') center / cover' : 'linear-gradient(135deg, ' + d.color + ', ' + d.fuerte + ')',
      detalle: 'Mañana a las ' + d.nueva + ': ' + d.corto.toLowerCase(),
      avisoOp: p >= 8 ? 1 : 0,
      avisoY: p >= 8 ? '0px' : '-14px',
      sectores: todos.map((s, n) => ({
        nombre: s.nombre, on: n === i ? 'true' : 'false',
        raya: n === i ? s.color : 'rgba(255,255,255,0.30)', tinta: n === i ? '#FFFFFF' : 'rgba(255,255,255,0.82)', peso: n === i ? 800 : 500,
        pick: () => this.reproducir(n, 5)
      })),
      mensajes: d.chat.map((texto, n) => {
        const bot = n % 2 === 1;
        const visto = p >= [1, 3, 4, 5][n];
        return { texto: texto, t: horas[n], lado: bot ? 'flex-start' : 'flex-end', fondo: bot ? '#FFFFFF' : d.fuerte, tinta: bot ? '#0F1420' : '#FFFFFF', hora: bot ? '#5F6776' : 'rgba(255,255,255,0.85)', esquina: bot ? '18px 18px 18px 5px' : '18px 18px 5px 18px', op: visto ? 1 : 0, y: visto ? '0px' : '8px', puntos: (n === 1 && p === 2) ? 'flex' : 'none' };
      }),
      agenda: d.agenda.map((f, n) => {
        const nueva = f[0] === d.nueva;
        const libre = f[1] === '';
        const sale = nueva && p < 7;
        const dx = g.bx - (g.cardL + g.chipC);
        const dy = g.by - (g.cardT + g.head + (n + 0.5) * g.row);
        return { hora: f[0], texto: libre ? 'Libre' : f[1], corto: d.corto,
          fondo: libre ? '#FFFFFF' : '#F1F2F5', borde: libre ? '1.5px dashed #C3C8D2' : '1.5px solid #F1F2F5', tinta: libre ? '#565E6D' : '#0F1420',
          z: nueva ? 5 : 1,
          chip: nueva ? 'flex' : 'none',
          op: p >= 6 ? 1 : 0,
          x: (sale ? dx : 0) + 'px', y: (sale ? dy : 0) + 'px',
          escala: p === 6 ? 1.08 : 1,
          sombra: p === 6 || p === 7 ? '0 18px 30px rgba(15,20,32,0.30)' : '0 0 0 rgba(15,20,32,0)',
          mx: p >= 7 ? 'transform 0.9s cubic-bezier(0.35, 0, 0.25, 1)' : 'none',
          my: p >= 7 ? 'transform 0.9s cubic-bezier(0.6, 0, 0.2, 1)' : 'none' };
      })
    });
  }
}

    return Component; })();
  const leer = (v, k) => k.trim().split('.').reduce((o, x) => o == null ? o : o[x], v);
  const rellena = (t, v) => t.replace(/\{\{([^}]*)\}\}/g, (m, k) => { const x = leer(v, k); return typeof x === 'function' || x == null ? '' : String(x); });
  function iguala(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b.cloneNode(true)); return; }
    if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    if (a.nodeType !== 1 && a.nodeType !== 11) return;
    if (a.nodeType === 1) {
      for (const x of [...b.attributes]) if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value);
      for (const x of [...a.attributes]) if (!b.hasAttribute(x.name)) a.removeAttribute(x.name);
    }
    hijos(a, b);
  }
  function hijos(a, b) {
    const va = [...a.childNodes], nu = [...b.childNodes];
    for (let i = 0; i < Math.max(va.length, nu.length); i++) {
      if (!va[i]) a.appendChild(nu[i].cloneNode(true));
      else if (!nu[i]) va[i].remove();
      else iguala(va[i], nu[i]);
    }
  }
  function pinta() {
    const v = activo.renderVals(); clics = [];
    vistos[activo.state.sector] = true;
    /* cada fondo se descarga solo cuando se va a ver */
    v.fondos = v.fondos.map((f, i) => vistos[i] ? f : Object.assign({}, f, { img: 'none' }));
    const h = plantilla.replace(/<sc-for list="\{\{ (\w+) \}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (m, lista, alias, dentro) =>
      v[lista].map((item) => {
        const propio = Object.assign({}, v, { [alias]: item });
        const conClic = dentro.replace(/onClick="\{\{ ([\w.]+) \}\}"/g, (m2, k) => { clics.push(leer(propio, k)); return 'data-clic="' + (clics.length - 1) + '"'; });
        return rellena(conClic, propio);
      }).join(''));
    const t = document.createElement('template'); t.innerHTML = rellena(h, v);
    hijos(zona, t.content);
  }
  function ver() {
    const nuevo = window.innerWidth < 600 ? 'movil' : 'ordenador';
    if (nuevo === modo) return;
    if (activo) activo.componentWillUnmount();
    modo = nuevo; zona.textContent = '';
    plantilla = modo === 'movil' ? PLANTILLA_MV : PLANTILLA_PC;
    activo = new (modo === 'movil' ? MV : PC)({});
    pinta(); zona.dataset.listo = '1'; activo.componentDidMount();
  }
  zona.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-clic]');
    if (boton) { clics[+boton.dataset.clic](); return; }
    if (e.target.closest('a[href="#asistente"]')) {
      e.preventDefault();
      const chat = document.getElementById('nb-bot'), panel = document.getElementById('nb-panel');
      if (chat && panel && getComputedStyle(panel).display === 'none') chat.click();
    }
  });
  const escrito = zona.innerHTML;
  function arranca() {
    try { ver(); }
    catch (e) { delete zona.dataset.listo; zona.innerHTML = escrito; document.documentElement.classList.remove('js'); console.error(e); }
  }
  window.addEventListener('resize', arranca);
  arranca();
})();
