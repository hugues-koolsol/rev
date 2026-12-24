"use strict";
/* CLIENT */
const __xer=/* code erreur */0;
const __xsu=/* code succès */1;
const __xal=/* code alarme */2;
const __xif=/* code information */3;
const __xdv=/* code déverminage */4;
const __xst=/* statut */'__xst';
const __xva=/* valeurs */'__xva';
const __xsi=/* signaux */'__xsi';
const __xac=/* actions */'__xac';
/*
  #html_initial
  affiche_page_d_accueil()
  ajoute_les_evenements_aux_boutons()
  traite_menu
*/
/*
  Interface Globale coté client
*/
class __ig1{
    moi='__ig1';
    __version='';
    __le_port=0;
    __le_serveur='';
    __deverminage=0;
    #__worker=null;
    #la_sous_fenetre1=null;
    #vv_div_des_positions_du_curseur=null;
    #liste_des_appels_au_serveur=[];
    date_derniere_navigation=performance.now();
    stockage_local={};
    css_dimensions={};
    cle_lst0='';
    reference_stockage_local={};
    __rev1=null;
    __fnt1=null;
    __fnts_c_et_s=null;
    #sans_maj_de_hash=false;
    #avec_maj_de_hash=__xer;
    #maj_hash_init_fait=false;
    #maj_hash_fait=false;
    #ecran_tactile='ontouchstart' in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
    #genre_safari=null;
    #genre_crios=null;
    #timeout_de_dispatition_de_message=null;
    #boutons_masques_avant_appel=[];
    #liste_des_modules_dynamiques=[];
    chi_id_utilisateur=0;
    chi_id_acces=0;
    chi_id_projet=0;
    #changement_hash_par_programme=false;
    #nombre_de_tentatives_de_reconnexion_au_websocket=0;
    zones_des_editeur=[];
    __liste_des_genres={};
    __liste_des_sql={};
    __liste_des_autorisations1={};
    __liste_des_grandeurs={};
    #redirecting=false;
    /*
      en réalité 802 736 280  : c'est le plus gros fichier que j'ai essayé de télécharger mais je pense qu'on peut faire plus
      ici on met 900 000 000
    */
    #poids_max_televersement=900e6;
    __decallage_page_avant_envoi=0;
    les_svg={};
    largeur_ecran_limite=550;
    temps_performance0=0;
    temps_performance1=0;
    temps_performance1=0;
    temps_performance2=0;
    temps_performance3=0;
    temps_performance4=0;
    temps_performance5=0;
    temps_performance6=0;
    temps_performance7=0;
    temps_performance8=0;
    temps_performance9=0;
    /*
      =============================================================================================================
    */
    async #traite_message_recupere_du_worker( par ){
        this.date_derniere_navigation=performance.now();
        let le_colis1=par.data;
        this.temps_performance0=performance.now();
        if(this.__deverminage === 2){
            console.log( '%cdeverminage 2 __ig1_c' , 'background:black;color:white;' , le_colis1 );
            console.log( "this.temps_performance0=" + this.temps_performance0 );
        }
        if(le_colis1.hasOwnProperty( '__liste_des_genres' )){
            this.__liste_des_genres=le_colis1.__liste_des_genres;
        }
        if(le_colis1.hasOwnProperty( '__liste_des_sql' )){
            this.__liste_des_sql=le_colis1.__liste_des_sql;
        }
        if(le_colis1.hasOwnProperty( '__liste_des_grandeurs' )){
            if(le_colis1.__maj_interactive_des_grandeurs === 1){
                this.__liste_des_grandeurs[le_colis1.__base_des_grandeurs]=le_colis1.__liste_des_grandeurs;
                return({"__xst" : __xsu});
            }else{
                this.__liste_des_grandeurs=le_colis1.__liste_des_grandeurs;
            }
        }
        if(le_colis1.hasOwnProperty( '__version' ) && le_colis1.__version !== this.__version){
            this.fermer_la_sous_fenetre();
            let tt='';
            tt+='<h2 class="yy__0" style="margin-top:5em;min-height:3em;padding:1em;text-shadow:none;line-height:1.5em;">La version du programme a changé !</h2>';
            tt+='<div style="text-align:center;font-size:1.3rem;line-height:1.3em;"> cliquez là : ';
            tt+=' <button class="yy__bcar1 yy__1 yy_svg1" style="min-height: 2em;min-width: 2em;" title="rechargez la page"  rev_clic1="m1(n1(__ig1),f1(recharger_la_page()))">' + this.les_svg.recharger_la_page + '</button>';
            tt+=' pour recharger la page ou bien appuyez sur la touche <b>F5</b>';
            tt+='</div>';
            this.maj_contenu_principal( tt );
            try{
                this.maj_htm2( 'vv_nav' , '' );
            } catch {}
            return({"__xst" : __xsu});
        }
        if(le_colis1 && le_colis1.hasOwnProperty( '__xva' ) && le_colis1.__xva.hasOwnProperty( 'les_menu1' )){
            this.maj_menu( [] , 0 , le_colis1 );
        }
        this.#maj_hash_init_fait=false;
        this.#maj_hash_fait=false;
        setTimeout( () => {
                /* console.log('this.maj_hash_fait=',this.maj_hash_fait) */
                /* console.log('this.maj_hash_init_fait=',this.maj_hash_init_fait) */
                this.maj_hash_fait=false;
                this.maj_hash_init_fait=false;
        } , 750 );
        this.chi_id_acces=le_colis1.hasOwnProperty( 'chi_id_acces' ) ? ( le_colis1.chi_id_acces ) : ( this.chi_id_acces );
        this.chi_id_projet=le_colis1.hasOwnProperty( 'chi_id_projet' ) ? ( le_colis1.chi_id_projet ) : ( this.chi_id_projet );
        this.chi_id_utilisateur=le_colis1.hasOwnProperty( 'chi_id_utilisateur' ) ? ( le_colis1.chi_id_utilisateur ) : ( this.chi_id_utilisateur );
        this.#sans_maj_de_hash=false;
        /* pas_de_maj_de_hash */
        this.#avec_maj_de_hash=__xer;
        /* } */
        let un_message_trouve=false;
        let un_message_d_erreur_trouve=false;
        for(let i in le_colis1.__xsi){
            if((i === '__xer' || i === '__xal' || i === '0' || i === '2' || i === '4') && le_colis1.__xsi[i].length > 0){
                un_message_d_erreur_trouve=true;
            }
            for(let j in le_colis1.__xsi[i]){
                this.ajoute_message( {"__xst" : i ,"__xme" : le_colis1.__xsi[i][j]} );
                un_message_trouve=true;
            }
        }
        if(le_colis1.__xst !== __xsu){
            if(un_message_trouve === false){
                let txt=le_colis1.hasOwnProperty( '__xme' ) ? ( le_colis1.__xme + '<br />' ) : ( '' );
                txt+='Erreur coté serveur';
                this.ajoute_message( {"__xst" : __xer ,"__xme" : txt} );
            }
            /* this.fermer_la_sous_fenetre(); */
            this.affiche_les_messages();
            this.retablir_les_boutons_masques( le_colis1 );
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }else{
            if(le_colis1.__xva.hasOwnProperty( '__liste_des_autorisations1' )){
                this.__liste_des_autorisations1=le_colis1.__xva.__liste_des_autorisations1;
            }
            if(le_colis1.__xac !== ''){
                let obj1=this.__rev1.rev_tm( le_colis1.__xac );
                if(obj1.__xst !== __xsu){
                    this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de message reçu du worker' + this.nl2() + obj1.__xme} );
                    this.affiche_les_messages();
                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                }
                /*
                  ============= appel des actions ==============
                */
                let obj2=await this.__xac( obj1.__xva , 0 , le_colis1 );
                /*
                  ============= appel des actions ==============
                */
                if(obj2.__xst !== __xsu){
                    let cumul_message=__xsu;
                    if(obj2.hasOwnProperty( 'cumul_message' ) && obj2.cumul_message === __xer){
                        cumul_message=__xer;
                    }else{
                        /* debugger; */
                        if(!obj2.hasOwnProperty( '__xme' )){
                            if(this.__deverminage >= 2){
                                this.ajoute_message( {"__xst" : __xer ,"__xme" : this.nl2()} );
                            }
                        }
                    }
                    this.affiche_les_messages();
                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                }else{
                    if(this.avec_maj_de_hash === __xsu){
                        debugger;
                        this.maj_hash( obj1.__xva , 0 );
                    }
                }
                this.retablir_les_boutons_masques( le_colis1.__xva );
            }
        }
        if(un_message_trouve === true){
            this.affiche_les_messages( null , le_colis1 );
            if(un_message_d_erreur_trouve === true){
                return({"__xst" : __xer ,"__xme" : this.nl2()});
            }else{
                return({"__xst" : __xsu});
            }
        }else{
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    async m1( m1 , mat , d , __xva_param=null , evenement=null ){
        let l01=mat.length;
        let dejà_importe=[];
        let f1='';
        let indice=0;
        for( let k=d + 1 ; k < l01 ; k=mat[k][12] ){
            if(mat[k][2] === 'f'){
                /* fonctions=mat[k + 1][1]; */
                indice=k;
                break;
            }
        }
        let nom_de_classe=m1;
        let nom_a_importer=m1;
        if(m1.slice( -1 ) === '_'){
            nom_a_importer+='.js';
            nom_de_classe=m1.substr( 0 , m1.length - 1 );
        }else{
            nom_a_importer+='_c.js';
        }
        if(indice === 0){
            return(affiche_les_messages( {"__xst" : __xer ,"__xme" : 'il manque une fonction dans m1 ' + JSON.stringify( mat )} ));
        }
        if(!this.#liste_des_modules_dynamiques.hasOwnProperty( m1 )){
            /*
              si le module n'a pas encore été chargé
            */
            let module=null;
            if(!(nom_a_importer === '__ig1_c.js' || '__fnt1_c.js' === nom_a_importer)){
                if(this.chi_id_utilisateur !== 1){
                    try{
                        /* console.log('%celem=','background:lightgreen;',nom_a_importer) */
                        let elem=this.__liste_des_autorisations1[nom_a_importer];
                        /* console.log( '%celem=' , 'background:lightblue;' , elem ); */
                        if(elem){
                            if(elem.cht_condition_js_source !== null){
                                let aa=eval( elem.cht_condition_js_source );
                                if(aa && aa === true){
                                }else{
                                    if(elem.cht_notification_ko_source && elem.cht_notification_ko_source !== ''){
                                        this.affiche_les_messages( {"__xst" : __xal ,"__xme" : elem.cht_notification_ko_source} );
                                    }else{
                                        this.affiche_les_messages( {"__xst" : __xer ,"__xme" : 'CL erreur autorisation 1 pour ' + nom_a_importer.substr( 0 , nom_a_importer.length - 3 )} );
                                    }
                                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                                }
                            }else{
                                /* ok, pas de condition particulière à tester */
                            }
                            if(elem.che_pour_sous_liste_autorisation === 1){
                                if(!(mat[d + 1][1] === 'sous_liste2'
                                           || mat[d + 1][1] === 'zones_sous_liste2'
                                           || mat[d + 1][1] === 'obtenir_les_grandeurs_pour_filtre_liste2'
                                           || mat[d + 1][1] === 'obtenir_les_grandeurs_pour_sous_liste2')
                                ){
                                    this.affiche_les_messages( {"__xst" : __xer ,"__xme" : 'CL erreur autorisation 5 pour ' + nom_a_importer.substr( 0 , nom_a_importer.length - 3 )} );
                                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                                }
                            }
                        }else{
                            if(this.chi_id_utilisateur === 0){
                                this.executer1( 'pm1(m1(n1(_connexion1),f1(page_connexion1())))' );
                                this.affiche_les_messages( {"__xst" : __xer ,"__xme" : 'connectez vous !'} );
                            }else{
                                this.affiche_les_messages( {"__xst" : __xer ,"__xme" : 'CL erreur autorisation 3'} );
                            }
                            return({"__xst" : __xer ,"__xme" : this.nl2()});
                        }
                    }catch(e){
                        console.error( e.stack );
                    }
                }
            }
            dejà_importe.push( nom_a_importer );
            try{
                module=await import( './f0?n0=' + nom_a_importer + '&__version=' + __version );
                this.#liste_des_modules_dynamiques[m1]={"objet1" : null};
            }catch(e){
                console.error( e );
                if(e.message.indexOf( 'Failed to fetch dynamically imported module' ) >= 0){
                    this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Le module "' + m1 + '" n\'a pas pas pu être chargé ( voir traces réseau )'} );
                }else{
                    let re_source=this.__rev1.matrice_vers_source_rev1( mat , d , true , d + 1 );
                    this.ajoute_message( {
                            "__xst" : __xer ,
                            "__xme" : 'erreur import du module pour appel à ' + re_source.__xva + '<br />voir console pour numéro de ligne dans "' + nom_de_classe + '" ' + this.nl2( e )
                        } );
                }
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2()});
            }
            /* ancienne position */
            /* this.#liste_des_modules_dynamiques[m1]={"objet1" : null}; */
            if(this.#liste_des_modules_dynamiques[m1].objet1 === null){
                try{
                    this.#liste_des_modules_dynamiques[m1].objet1=new module[nom_de_classe]( mat , indice , this );
                }catch(e){
                    console.error( e );
                    this.ajoute_message( {
                            "__xst" : __xer ,
                            "__xme" : 'erreur new "' + nom_de_classe + '"<br /><b>Regardez la console pour repérer l\'erreur</b> ' + this.nl2( e )
                        } );
                    this.affiche_les_messages();
                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                }
            }
            for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
                let obj=null;
                try{
                    /*#
                      =====================================================================
                      appel du module qui vient d'être charge
                      =====================================================================
                      if(this.__deverminage === 2){
                          console.log( '%cappel du module qui vient d\'être charge ' + m1 + '.' + mat[i][1] + '()' , 'background:LightCoral;' );
                      }
                    */
                    obj=this.#liste_des_modules_dynamiques[m1].objet1[mat[i][1]]( mat , i , __xva_param );
                    /*
                      =============================================================================
                      appel du module qui vient d'être charge
                      =============================================================================
                    */
                }catch(e){
                    let complement='';
                    let tab1=e.stack.split( '\n' );
                    if(tab1[0].indexOf( 'TypeError:' ) >= 0 && tab1[0].indexOf( 'is not a function' ) >= 0){
                        complement=tab1[0].substr( 0 , tab1[0].indexOf( 'is not a function' ) );
                        complement=complement.replace( 'TypeError:' , '' ).trim();
                        complement='<br /><b>la fonction "' + complement + '" existe-t-elle ?</b>';
                    }else{
                        complement='<br />Existe-t-elle ? est-elle publique 1?';
                    }
                    console.log( e.stack );
                    this.retablir_les_boutons_masques( __xva_param );
                    this.ajoute_message( {
                            "__xst" : __xer ,
                            "__xme" : 'Impossible d\'appeler la fonction "' + mat[i][1] + '" du module "' + m1 + '" ' + complement + '<br />' + this.nl2( e )
                        } );
                    this.affiche_les_messages();
                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                }
                if(obj){
                    if(obj.hasOwnProperty( '__xst' ) && obj.__xst !== __xsu){
                        this.retablir_les_boutons_masques( __xva_param );
                        this.ajoute_message( {
                                "__xst" : __xer ,
                                "__xme" : 'Impossible d\'appeler la fonction "' + mat[i][1] + '" du module "' + m1 + '" <br />Existe-t-elle ? est-elle publique 2? <br />' + this.nl2()
                            } );
                        this.affiche_les_messages();
                        return({"__xst" : __xer ,"__xme" : this.nl2()});
                    }else{
                        /* console.error('%c AFR CAS NON TRAITE m1(n1('+m1+'),f1('+mat[i][1]+'))','background:red;color:yellow;'); */
                    }
                }else{
                    /* console.error('%c AFR CAS NON TRAITE m1(n1('+m1+'),f1('+mat[i][1]+'))','background:red;color:yellow;'); */
                }
            }
            this.retablir_les_boutons_masques( __xva_param );
        }else{
            if(!(nom_a_importer === '__ig1_c.js' || '__fnt1_c.js' === nom_a_importer)){
                if(true){
                    try{
                        /* console.log('%celem=','background:lightgreen;',nom_a_importer) */
                        let elem=this.__liste_des_autorisations1[nom_a_importer];
                        /* console.log('%celem=','background:lightblue;',elem) */
                        if(elem){
                            if(elem.cht_condition_js_source !== null){
                                let aa=eval( elem.cht_condition_js_source );
                                if(aa && aa === true){
                                }else{
                                    if(elem.cht_notification_ko_source && elem.cht_notification_ko_source !== ''){
                                        this.affiche_les_messages( {"__xst" : __xal ,"__xme" : elem.cht_notification_ko_source} );
                                    }else{
                                        this.affiche_les_messages( {"__xst" : __xer ,"__xme" : 'CL erreur autorisation 2 pour ' + nom_a_importer.substr( 0 , nom_a_importer.length - 3 )} );
                                    }
                                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                                }
                            }else{
                                /* ok, pas de condition particulière à tester */
                            }
                            if(elem.che_pour_sous_liste_autorisation === 1){
                                if(!(mat[d + 1][1] === 'zones_sous_liste2'
                                           || mat[d + 1][1] === 'appel_serveur_pour_zones_sous_liste2'
                                           || mat[d + 1][1] === 'selectionner_des_grandeur_de_la_liste_pour_le_filtre'
                                           || mat[d + 1][1] === 'obtenir_les_grandeurs_pour_filtre_liste2'
                                           || mat[d + 1][1] === 'obtenir_les_grandeurs_pour_sous_liste2'
                                           || mat[d + 1][1] === 'selectionner_une_grandeur_sous_liste2'
                                           || mat[d + 1][1] === 'raz_champ_filtre_grandeurs0'
                                           || mat[d + 1][1] === 'selectionner_une_grandeur_de_la_liste_pour_le_filtre'
                                           || mat[d + 1][1] === 'sous_liste2')
                                ){
                                    this.affiche_les_messages( {
                                            "__xst" : __xer ,
                                            "__xme" : 'CL erreur autorisation 6 pour ' + mat[d + 1][1] + ' ' + nom_a_importer.substr( 0 , nom_a_importer.length - 3 )
                                        } );
                                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                                }
                            }
                        }else{
                            this.affiche_les_messages( {"__xst" : __xer ,"__xme" : 'CL erreur autorisation 4'} );
                            return({"__xst" : __xer ,"__xme" : this.nl2()});
                        }
                    }catch(e){
                        console.error( e.stack );
                    }
                }
            }
            /* déjà chargé */
            for( let i=indice ; i < l01 ; i=mat[i][12] ){
                try{
                    if( typeof this.#liste_des_modules_dynamiques[m1].objet1[mat[i][1]] === 'function'){
                        /*#
                          =============================================================
                          appel du module déjà charge
                          =============================================================
                          if(this.__deverminage === 2){
                              console.log( '%cappel du module déjà charge ' + m1 + '.' + mat[i][1] + '()' , 'background:Khaki;' );
                          }
                        */
                        let obj3=this.#liste_des_modules_dynamiques[m1].objet1[mat[i][1]]( mat , i , __xva_param , evenement );
                        /*
                          =====================================================================
                          appel du module déjà charge
                          =====================================================================
                        */
                        if(obj3 && obj3.then &&  typeof obj3.then === 'function'){
                            /*
                              si le module vient d'etre chargé, c'est une promesse
                            */
                        }else if(obj3 === undefined){
                            this.ajoute_message( {
                                     /*  */
                                    "__xst" : __xal ,
                                    "__xme" : 'la fonction ' + m1 + '.' + mat[i][1] + '() ne retourne rien'
                                } );
                        }else if(obj3.__xst !== __xsu){
                            let cumul_message=__xsu;
                            if(obj3.hasOwnProperty( 'cumul_message' ) && obj3.cumul_message === __xer){
                                cumul_message=__xer;
                            }else{
                                if(obj3.hasOwnProperty( '__xme' )){
                                    this.ajoute_message( {"__xst" : __xer ,"__xme" : obj3.__xme} );
                                }else{
                                    console.log( '%c' + this.nl2() , 'background:black;color:yellow;' );
                                }
                            }
                            this.affiche_les_messages();
                            this.retablir_les_boutons_masques( {"__xst" : __xer ,"__xva_param" : __xva_param} );
                            return({"__xst" : __xer ,"cumul_message" : cumul_message});
                        }else if(obj3.__xst === __xsu){
                        }
                    }else{
                        if( typeof this.#liste_des_modules_dynamiques[m1].objet1['f1'] === 'function'){
                            try{
                                let obj3=this.#liste_des_modules_dynamiques[m1].objet1.f1( mat , i , __xva_param );
                                if(obj3.then &&  typeof obj3.then === 'function'){
                                    /*
                                      si le module vient d'etre chargé, c'est une promesse
                                    */
                                }else if(obj3.__xst !== __xsu){
                                    let cumul_message=__xsu;
                                    if(obj3.hasOwnProperty( 'cumul_message' ) && obj3.cumul_message === __xer){
                                        cumul_message=__xer;
                                    }else{
                                        if(obj3.hasOwnProperty( '__xme' )){
                                            this.ajoute_message( {"__xst" : __xer ,"__xme" : obj3.__xme} );
                                        }else{
                                            this.ajoute_message( {"__xst" : __xer ,"__xme" : this.nl2()} );
                                        }
                                    }
                                    this.affiche_les_messages();
                                    this.retablir_les_boutons_masques( __xva_param );
                                    return({"__xst" : __xer ,"cumul_message" : cumul_message});
                                }
                            }catch(e2){
                                this.retablir_les_boutons_masques( __xva_param );
                                let t1='';
                                t1+='CLIENT : lors de l\'appel à la fonction ' + mat[i][1] + ' du modume ' + m1 + '<br />';
                                t1+=this.nl2( e2 ) + '<br />';
                                t1+='la méthode "' + mat[i][1] + '" existe-t-elle ? est-elle publique 3? retourne-t-elle __xst:__xsu';
                                this.ajoute_message( {"__xst" : __xer ,"__xme" : t1} );
                                this.affiche_les_messages();
                                return({"__xst" : __xer ,"__xme" : this.nl2()});
                            }
                        }else{
                            this.retablir_les_boutons_masques( __xva_param );
                            let t1='';
                            t1+=' erreur client lors de l\'appel à la fonction ' + mat[i][1] + ' du module ' + m1 + '<br />';
                            t1+='<br />';
                            t1+='la méthode "' + mat[i][1] + '" existe-t-elle ? est-elle publique 4? retourne-t-elle __xst:__xsu';
                            this.ajoute_message( {"__xst" : __xer ,"__xme" : t1} );
                            this.affiche_les_messages();
                            return({"__xst" : __xer ,"__xme" : this.nl2()});
                        }
                    }
                }catch(e1){
                    this.retablir_les_boutons_masques( __xva_param );
                    let t1='';
                    t1+=' erreur lors de l\'appel au js ' + m1 + '[' + mat[i][1] + ']<br />';
                    t1+=this.nl2( e1 ) + '<br />';
                    t1+='la méthode "' + mat[i][1] + '" existe-t-elle ? est-elle publique 5? retourne-t-elle __xst:__xsu';
                    this.ajoute_message( {"__xst" : __xer ,"__xme" : t1} );
                    this.affiche_les_messages();
                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                }
            }
            if(this.#liste_des_appels_au_serveur.length > 0){
                /* on ne rétablit pas les boutons car on attend le retour serveur */
            }else{
                this.retablir_les_boutons_masques( __xva_param );
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    async __xac( mat , d , données , evenement=null ){
        if(!Array.isArray( mat )){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : 'oops, on n\'a pas reçu une matrice dans __ig1.__xac() ' + this.nl2()} );
            this.affiche_les_messages();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        let comptage_action=0;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'fo1' && mat[i][8] > 0){
                comptage_action++;
                if(données === null){
                    /*
                      formulaire à envoyer, il doit y avoir un co1 [ nom du conteneur contenant les champs input/texterea...
                    */
                    let co1='';
                    let fo1={};
                    let nombre_de_valeurs_a_envoyer=0;
                    let contient_des_fichier_a_televerser=false;
                    let sur_table_virtuelle=false;
                    for( let j=i + 1 ; j < l01 ; j=mat[j][12] ){
                        if(mat[j][1] === 'sur_table_virtuelle' && mat[j][2] === 'f'){
                            sur_table_virtuelle=true;
                            break;
                        }
                    }
                    for( let j=i + 1 ; j < l01 ; j=mat[j][12] ){
                        if(mat[j][1] === 'co1' && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                            co1=mat[j + 1][1];
                            let t1=document.getElementById( co1 );
                            if(t1 === null){
                                this.ajoute_message( {"__xst" : __xer ,"__xme" : ' l\'id ' + co1 + ' n\'a pas été trouvé dans la page' + this.nl2()} );
                                this.affiche_les_messages();
                                return({"__xst" : __xer ,"__xme" : this.nl2()});
                            }
                            fo1[co1]={};
                            let lst=t1.getElementsByTagName( '*' );
                            for( let k=0 ; k < lst.length ; k++ ){
                                if(lst[k].value !== null && lst[k].id){
                                    if(lst[k].type && lst[k].type.toLowerCase() === 'checkbox'){
                                        fo1[co1][lst[k].id]=lst[k].checked;
                                        nombre_de_valeurs_a_envoyer++;
                                    }else if(lst[k].type && lst[k].type.toLowerCase() === 'file'){
                                        /*
                                          le téléversement de fichiers se passe ailleurs
                                        */
                                        contient_des_fichier_a_televerser=true;
                                    }else{
                                        if(sur_table_virtuelle === true){
                                            fo1[co1][lst[k].id]=this.utf8ToAscii( lst[k].value );
                                        }else{
                                            fo1[co1][lst[k].id]=lst[k].value;
                                        }
                                        nombre_de_valeurs_a_envoyer++;
                                    }
                                }
                            }
                        }
                    }
                    if(co1 === ''){
                        this.ajoute_message( {"__xst" : __xer ,"__xme" : 'il manque le nom du formulaire co1(xxx) ' + this.nl2()} );
                        this.affiche_les_messages();
                        return({"__xst" : __xer ,"__xme" : this.nl2()});
                    }
                    for( let j=i + 1 ; j < l01 ; j=mat[j][12] ){
                        if(mat[j][1] === 'pm1' && mat[j][2] === 'f'){
                            /*
                              après un formulaire on peut faire un post-message ...
                            */
                            let re_source=this.__rev1.matrice_vers_source_rev1( mat , j , false , j + 1 );
                            if(re_source.__xst !== __xsu){
                                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de convertion de matrice en source ' + this.nl2()} );
                                this.affiche_les_messages();
                                return({"__xst" : __xer ,"__xme" : this.nl2()});
                                /* source=re_source.__xva; */
                            }
                            if(contient_des_fichier_a_televerser === true){
                            }else{
                                this.envoyer_un_colis_au_worker( {
                                        "__xac" : 'pm1(' + re_source.__xva + ')' ,
                                        "__xva" : {
                                             /*  */
                                            "__fo1" : fo1 ,
                                            "__co1" : co1
                                        }
                                    } );
                            }
                        }else if(mat[j][1] === 'm1' && mat[j][2] === 'f'){
                            /*
                              ... ou bien appeler un module, par exemple pour la vérification du formulaire avant envoie
                            */
                            let re_source=this.__rev1.matrice_vers_source_rev1( mat , j , false , j + 1 );
                            let cmd1='m1(' + re_source.__xva + ')';
                            this.executer1( cmd1 , {"__fo1" : fo1 ,"__co1" : co1} , evenement );
                        }else if(mat[j][1] === 'co1' && mat[j][2] === 'f'){
                        }else if(mat[j][1] === 'sur_table_virtuelle' && mat[j][2] === 'f'){
                        }else{
                            debugger;
                        }
                    }
                }else{
                    debugger;
                }
            }else if(mat[i][1] === 'pm1' && mat[i][8] > 0){
                comptage_action++;
                if(données === null){
                    let re_source=this.__rev1.matrice_vers_source_rev1( mat , i , false , i + 1 );
                    if(re_source.__xst !== __xsu){
                        this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de convertion de matrice en source ' + this.nl2()} );
                        this.affiche_les_messages();
                        return({"__xst" : __xer ,"__xme" : this.nl2()});
                        /* source=re_source.__xva; */
                    }
                    this.envoyer_un_colis_au_worker( {"__xac" : 'pm1(' + re_source.__xva + ')' ,"__xva" : {}} );
                }else{
                    if(i > 1 && données.__xva.hasOwnProperty( 'redirection' ) && données.__xva.redirection !== ''){
                        this.envoyer_un_colis_au_worker( {"__xac" : données.__xva.redirection ,"__xva" : {}} );
                    }else{
                        let ret1=await this.__xac( mat , i , données );
                        if(ret1.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : this.nl2()});
                        }
                    }
                }
            }else if(mat[i][1] === 'm1' && mat[i][8] > 0){
                comptage_action++;
                let n1='';
                let indice=-1;
                for( let j=i + 1 ; j < l01 ; j=mat[j][12] ){
                    if(mat[j][1] === 'n1' && mat[j][8] === 1){
                        n1=mat[j + 1][1];
                    }else if(mat[j][1] === 'f1' && mat[j][2] === 'f'){
                        indice=j;
                    }
                }
                if(n1 !== '' && indice > 0){
                    let ret1=await this.m1( n1 , mat , indice , données , evenement );
                    if(ret1.__xst !== __xsu){
                        return({"__xst" : __xer ,"__xme" : this.nl2()});
                    }
                }else{
                    debugger;
                    let re_source=this.__rev1.matrice_vers_source_rev1( mat , 0 , true , 1 );
                    this.ajoute_message( {"__xst" : __xer ,"__xme" : '<b>n1 vide ou f1 non trouvé dans :</b><br /><pre>' + re_source.__xva + '</pre> <br />' + this.nl2()} );
                    this.affiche_les_messages();
                    return({"__xst" : __xer ,"__xme" : this.nl2()});
                }
            }else if(mat[i][1] === 'confirmer1' && mat[i][8] > 0){
                comptage_action++;
                if(window.confirm( 'certain ?' )){
                    this.__xac( mat , i , données );
                }else{
                    this.retablir_les_boutons_masques( données );
                }
            }else{
                this.ajoute_message( {"__xst" : __xer ,"__xme" : '<b>l\'action "' + mat[i][1] + '" n\'est pas prévue</b> ' + this.nl2()} );
            }
        }
        if(comptage_action === 0){
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    envoyer_un_colis_au_worker( obj ){
        if(this.stockage_local.aspect['--supprimer_les_messages_affiches_lors_d_un_envoi_de_colis'].valeur === 1){
            this.supprimer_les_messages();
        }
        this.__decallage_page_avant_envoi=parseInt( document.documentElement.scrollTop , 10 );
        if(!obj.hasOwnProperty( '__xva' )){
            obj[__xva]={};
        }
        if(!obj.hasOwnProperty( '__xac' )){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : 'il manque __xac pour l\'appel à envoyer_un_colis_au_worker() '} );
            this.affiche_les_messages();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        obj.__xva['__parametres']=this.stockage_local['parametres'];
        this.#liste_des_appels_au_serveur.push( {"contexte" : 'envoyer_un_colis_au_worker' ,"__xac" : obj.__xac} );
        this.#__worker.postMessage( obj );
    }
    /*
      =============================================================================================================
    */
    afficher_les_zones( nz ){
        let tab=['vv_ecran_liste','vv_ecran_creation','vv_ecran_suppression','vv_ecran_modification','vv_ecran_visualisation'];
        for( let i=0 ; i < tab.length ; i++ ){
            /* les éléments qui commencent par */
            let lst=document.querySelectorAll( '[id^="' + tab[i] + '"]' );
            if(tab[i] === nz){
                for( let j=0 ; j < lst.length ; j++ ){
                    try{
                        if(lst[j].id && lst[j].id.indexOf( 'zone_boutons' ) >= 0){
                            lst[j].style.display='inline-block';
                            lst[j].style.position='fixed';
                        }else{
                            lst[j].style.display='';
                        }
                    }catch(e){
                        debugger;
                    }
                }
            }else{
                for( let j=0 ; j < lst.length ; j++ ){
                    try{
                        if(lst[j].id.indexOf( 'boutons' ) < 0){
                            this.maj_htm1( lst[j] , '' );
                        }
                        lst[j].style.display='none';
                    }catch(e){
                        debugger;
                    }
                }
            }
        }
    }
    /*
      =============================================================================================================
    */
    afficher_le_titre_des_zones( nom_de_la_zone , nom_de_le_methode_entree , préfixe_titre , id_element , nom_de_la_classe_js , nom_du_champ_cle ){
        let a=document.getElementById( nom_de_la_zone );
        if(a === null){
            this.initialisation_des_zones( nom_de_la_classe_js , nom_du_champ_cle );
        }
        a=document.getElementById( 'vv_titre_de_la_page' );
        let bouton_retour='<button title="retour à la liste" id="vv_bouton_retour_a_la_liste" class="yy_svg1 yy_btn_retour_liste" rev_clic1="';
        bouton_retour+='m1(n1(' + nom_de_la_classe_js + '),f1(' + nom_de_le_methode_entree + '()))';
        bouton_retour+='">' + this.les_svg.lst_des_elts + '</button>';
        let sujet='modification';
        if('vv_ecran_modification' === nom_de_la_zone){
            sujet='modification';
        }else if('vv_ecran_suppression' === nom_de_la_zone){
            sujet='suppression';
        }else if('vv_ecran_visualisation' === nom_de_la_zone){
            sujet='visualisation';
        }else if('vv_ecran_creation' === nom_de_la_zone){
            sujet='création';
        }
        let titre=sujet + ' ' + préfixe_titre + (id_element === null ? ( '' ) : ( ' (' + id_element + ')' ));
        if(a.innerHTML !== bouton_retour + titre){
            this.maj_htm1( a , bouton_retour + titre );
            this.afficher_les_zones( nom_de_la_zone );
        }
    }
    /*
      =============================================================================================================
    */
    aller_a_la_page_confirmation_supprimer( mat , d ){
        let nom_module='';
        let nom_du_champ_cle='';
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_module' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_module=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ_cle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ_cle=mat[i + 1][1];
            }
        }
        if(nom_module !== '' && nom_du_champ_cle !== '' && document.getElementById( nom_du_champ_cle )){
            let zone=document.getElementById( nom_du_champ_cle );
            if(!this.est_entier_positif( zone.value )){
                return({"__xst" : __xer ,"__xme" : this.nl2()});
            }
            let aller_a='pm1(m1(n1(' + nom_module + '),f1(page_confirmation_supprimer1(' + nom_du_champ_cle + '(' + zone.value + ')))))';
            return(this.executer1( aller_a , null , null ));
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    aller_a_la_page_modification1( mat , d ){
        let nom_module='';
        let nom_du_champ_cle='';
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_module' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_module=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ_cle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ_cle=mat[i + 1][1];
            }
        }
        if(nom_module !== '' && nom_du_champ_cle !== '' && document.getElementById( nom_du_champ_cle )){
            let zone=document.getElementById( nom_du_champ_cle );
            if(!this.est_entier_positif( zone.value )){
                return({"__xst" : __xer ,"__xme" : this.nl2()});
            }
            let aller_a='pm1(m1(n1(' + nom_module + '),f1(page_modification1(' + nom_du_champ_cle + '(' + zone.value + ')))))';
            return(this.executer1( aller_a , null , null ));
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    initialisation_des_zones( nom_module , nom_du_champ_cle ){
        let o1='';
        let tt1='';
        o1+='<div>';
        o1+=' <h1 id="vv_titre_de_la_page" data-contexte="' + nom_module + '"></h1>';
        /* liste */
        o1+='<div id="vv_ecran_liste_zone_filtre" style="display:none;"></div>';
        o1+='<div id="vv_ecran_liste_zones_navigation1"  class="yy_navigation_liste"  style="display:none;">';
        o1+='  <div id="vv_ecran_liste_boutons_avant" style="display:none;"></div>';
        o1+='  <button id="vv_ecran_liste_bouton_precedents"  class="yy_b1 yy_suivant_precedent_inactif" rev_clic1="';
        o1+='m1(n1(' + nom_module + '),f1(aller_a_la_page(vv_ecran_liste_bouton_precedents)))';
        o1+='" data-numero_page="-1" style="display:none;">&laquo;</button>';
        o1+='  <button id="vv_ecran_liste_bouton_suivants" class="yy_b1 yy_suivant_precedent_inactif"  rev_clic1="';
        o1+='m1(n1(' + nom_module + '),f1(aller_a_la_page(vv_ecran_liste_bouton_suivants)))';
        o1+='"  data-numero_page="-1" style="display:none;">&raquo;</button>';
        o1+='  <div id="vv_ecran_liste_zone_pages" style="display:none;"></div>';
        o1+='</div>';
        o1+='<div id="vv_ecran_liste_zone_contenu" style="display:none;"></div>';
        o1+='<div id="vv_ecran_liste_zone_complement" style="display:none;"></div>';
        /*
          création
        */
        o1+='<div id="vv_ecran_creation_zone_contenu" style="display:none;"></div>';
        o1+='<div id="vv_ecran_creation_zone_boutons"  style="display:none;">';
        tt1='fo1(co1(vv_ecran_creation_zone_contenu),m1(n1(' + nom_module + '),f1(verifier_creer1())))';
        o1+='   <button id="vv_ajouter_un_element_' + nom_module + '" class="yy_b1 yy__3" rev_clic1="' + tt1 + '" data-indicateur_graphique1="bouton_ajout_zone1">ajouter</button>';
        tt1='fo1(co1(vv_ecran_creation_zone_contenu),m1(n1(' + nom_module + '),f1(verifier_creer1(retour_a_la_liste()))))';
        o1+='   <button id="vv_ajouter_un_element_et_retour_a_la_ligne_' + nom_module + '" class="yy_b1 yy__3" rev_clic1="' + tt1 + '" data-indicateur_graphique1="bouton_ajout_zone2">ajouter et revenir à la liste</button>';
        o1+='</div>';
        o1+='<div id="vv_ecran_creation_zone_complement" style="display:none;"></div>';
        /*
          visualisation
        */
        o1+='<div id="vv_ecran_visualisation_zone_contenu" style="display:none;"></div>';
        o1+='<div id="vv_ecran_visualisation_zone_complement" style="display:none;"></div>';
        /*
          suppression
        */
        o1+='<div id="vv_ecran_suppression_zone_contenu" style="display:none;"></div>';
        o1+='<div id="vv_ecran_suppression_zone_boutons" style="display:none;display:none;">';
        o1+='  <button class="yy_b1 yy__2" rev_clic1="fo1(co1(vv_ecran_suppression_zone_contenu),pm1(m1(n1(' + nom_module + '),f1(supprimer1()))))" title="je confirme la suppression" data-indicateur_graphique1="bouton_suppression_zone1">je confirme la suppression</button>';
        o1+='  <button class="yy_b1 yy__3" id="vv_bouton_aller_page_edition_' + nom_module + '" rev_clic1="m1(n1(' + this.moi + '),f1(aller_a_la_page_modification1(nom_module(\'' + nom_module + '\'),nom_du_champ_cle(\'' + nom_du_champ_cle + '\'))))" title="modifier">aller à la modification</button>';
        o1+='</div>';
        o1+='<div id="vv_ecran_suppression_zone_complement" style="display:none;"></div>';
        /*
          modification
        */
        o1+='<div id="vv_ecran_modification_zone_contenu" style="display:none;"></div>';
        o1+='<div id="vv_ecran_modification_zone_boutons" style="display:none;">';
        o1+='  <button id="vv_bouton_modifier_seulement_' + nom_module + '" class="yy_b1 yy__3" data-indicateur_graphique1="bouton_modification_zone1" ';
        o1+='    rev_clic1="fo1(co1(vv_ecran_modification_zone_contenu),m1(n1(' + nom_module + '),f1(verifier_modifier1())))" ';
        o1+='    title="">modifier</button>    ';
        o1+='  <button class="yy_b1 yy__3" id="vv_bouton_modifier_et_retour_' + nom_module + '" data-indicateur_graphique1="bouton_modification_zone2" ';
        o1+='    rev_clic1="fo1(co1(vv_ecran_modification_zone_contenu),m1(n1(' + nom_module + '),f1(verifier_modifier1(retour_a_la_liste()))))" ';
        o1+='    title="">modifier et retour</button>';
        o1+='  <button class="yy_svg1 yy__2" id="vv_bouton_aller_page_confirmation_supprimer_' + nom_module + '" ';
        o1+='    rev_clic1="m1(n1(' + this.moi + '),f1(aller_a_la_page_confirmation_supprimer(nom_module(\'' + nom_module + '\'),nom_du_champ_cle(\'' + nom_du_champ_cle + '\'))))" ';
        o1+='    title="page de confirmation de suppression">' + this.les_svg.poubelle + '</button>';
        o1+='</div>';
        o1+='<div id="vv_ecran_modification_zone_complement" style="display:none;"></div>';
        this.maj_contenu_principal( o1 );
    }
    /*
      =============================================================================================================
    */
    initialisation_filtre_sous_fenetre2( nom_de_zone , contenu_de_sous_liste2 , titre , __sous_titre_a_afficher='' ){
        /* affichage des zones filtres */
        this.maj_htm2( 'vv_contenu_de_sous_liste2' , contenu_de_sous_liste2 );
        if(__sous_titre_a_afficher !== ''){
            document.getElementById( 'vv_titre_sous_liste_2' ).innerText='selection ' + __sous_titre_a_afficher;
        }else{
            document.getElementById( 'vv_titre_sous_liste_2' ).innerText='selection ' + titre;
        }
        let zones_filtre2=document.getElementById( nom_de_zone );
        if(zones_filtre2){
            let lst_inp=zones_filtre2.getElementsByTagName( 'input' );
            if(lst_inp.length > 0){
                let a_selectionner=null;
                for( let i=0 ; i < lst_inp.length && a_selectionner === null ; i++ ){
                    if(a_selectionner === null && lst_inp[i].value !== ''){
                        a_selectionner=lst_inp[i];
                        break;
                    }
                }
                if(a_selectionner !== null){
                    a_selectionner.select();
                }else{
                    lst_inp[0].select();
                }
            }
            zones_filtre2.addEventListener( 'keyup' , ( e ) => {
                    if(e.keyCode === 13
                           && e.altKey === false
                           && e.ctrlKey === false
                           && e.metaKey === false
                           && e.shiftKey === false
                    ){
                        console.log( 'faire quelquechose ici e=' , e );
                        let btn2=document.getElementById( 'yy_bouton_loupe_sous_fenetre2' );
                        if(btn2){
                            let cmd2=btn2.getAttribute( 'rev_clic1' );
                            if(cmd2){
                                console.log( 'cmd2=' + cmd2 );
                                this.executer1( cmd2 , null , e );
                                return;
                            }
                        }
                    }
                } );
        }
        /* focus sur le premier champ text des zones filtres après 50 ms */
        setTimeout( function(){
                let lst1=document.getElementById( 'vv_contenu_de_sous_liste2' ).getElementsByTagName( 'input' );
                for( let i=0 ; i < lst1.length ; i++ ){
                    if(lst1[i].type && lst1[1].type.toLowerCase() === 'text'){
                        lst1[i].focus();
                        break;
                    }
                }
        } , 50 );
    }
    /*
      =============================================================================================================
    */
    appel_serveur_pour_zones_sous_liste2( mat , d ){
        let l01=mat.length;
        let module_appelant1='';
        let module_appele1='';
        let nom_libelle_dans_parent2='';
        let nom_champ_dans_parent2='';
        let chi_id_parametre=0;
        let methode_sur_click2='';
        let __sous_titre_a_afficher='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'module_appelant1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appelant1=mat[i + 1][1];
            }else if(mat[i][1] === 'module_appele1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appele1=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_libelle_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_libelle_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_champ_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_champ_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'chi_id_parametre' && mat[i][2] === 'f' && mat[i][8] === 1){
                chi_id_parametre=mat[i + 1][1];
            }else if(mat[i][1] === '__sous_titre_a_afficher' && mat[i][2] === 'f' && mat[i][8] === 1){
                __sous_titre_a_afficher=mat[i + 1][1];
            }else if(mat[i][1] === 'methode_sur_click2' && mat[i][2] === 'f'){
                let obj1=this.__rev1.m2t( mat , i );
                methode_sur_click2=obj1.__xva;
            }
        }
        let __fo1={};
        let __co1='sous_liste2';
        let lst=document.getElementById( 'sous_liste2' ).getElementsByTagName( 'input' );
        for( let i=0 ; i < lst.length ; i++ ){
            __fo1[lst[i].id]=lst[i].value;
        }
        let jso={"filtres" : {"sous_liste2" : __fo1}};
        sessionStorage.setItem( this.cle_lst0 + '_' + module_appele1 , JSON.stringify( jso ) );
        let xac='';
        xac+='pm1(m1(n1(' + module_appele1 + '),f1(sous_liste2(';
        xac+='__num_page(' + (__fo1['__num_page']??0) + '),';
        xac+='module_appelant1(' + module_appelant1 + '),';
        xac+='module_appele1(' + module_appele1 + '),';
        xac+='nom_champ_dans_parent2(' + nom_champ_dans_parent2 + '),';
        if(__sous_titre_a_afficher !== ''){
            xac+='__sous_titre_a_afficher(\'' + __sous_titre_a_afficher.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        }
        if(nom_libelle_dans_parent2 !== ''){
            xac+='nom_libelle_dans_parent2(\'' + nom_libelle_dans_parent2.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        }
        if(methode_sur_click2 !== ''){
            /* xac+='methode_sur_click2(\'' + methode_sur_click2.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),'; */
            xac+='methode_sur_click2(' + methode_sur_click2 + '),';
        }
        xac+='))))';
        this.envoyer_un_colis_au_worker( {"__xac" : xac ,"__xva" : {"__fo1" : {"sous_liste2" : __fo1} ,"__co1" : 'sous_liste2'}} );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    construire_les_zones_filtres2( mat , d , le_colis1 , that , __sous_titre_a_afficher='' ){
        let o1='';
        let l01=mat.length;
        let module_appelant1='';
        let module_appele1='';
        let nom_libelle_dans_parent2='';
        let nom_champ_dans_parent2='';
        let chi_id_parametre=0;
        let methode_sur_click2=le_colis1.__xva.hasOwnProperty( 'methode_sur_click2' ) ? ( le_colis1.__xva.methode_sur_click2 ) : ( '' );
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'module_appelant1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appelant1=mat[i + 1][1];
            }else if(mat[i][1] === 'module_appele1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appele1=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_libelle_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_libelle_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_champ_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_champ_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'chi_id_parametre' && mat[i][2] === 'f' && mat[i][8] === 1){
                chi_id_parametre=mat[i + 1][1];
            }
        }
        let premiere_zone_affichee='';
        let derniere_zone_non_vide='';
        let nom_zone_non_vide='';
        o1+='<div class="yy_filtre_liste1" id="sous_liste2">';
        for(let i in that.tableau_des_filtres.sous_liste2){
            let elem=that.tableau_des_filtres.sous_liste2[i];
            if(elem.masqué === false){
                o1+='    <div class="yy_bloc_filtre">';
                if(elem.hasOwnProperty( 'rerefence_a_une_grandeur' )){
                    let valeur_en_cours='';
                    if(le_colis1 && le_colis1.__xva.hasOwnProperty( 'criteres2' ) && le_colis1.__xva.criteres2.hasOwnProperty( i )){
                        valeur_en_cours=le_colis1.__xva.criteres2[i];
                    }else{
                        valeur_en_cours=that.filtres.sous_liste2[i];
                    }
                    let bck='background:yellow;';
                    if(valeur_en_cours === ''){
                        bck='';
                    }
                    o1+='        <div style="' + bck + '"><span>' + elem.nom + '</span></div>';
                    o1+='        <div>';
                    o1+='<button class="yy_b1 yy__4"  rev_clic1="';
                    o1+='m1(n1(__fnt1),f1(selection_sous_grandeur_filtre2(';
                    o1+='id_zone(' + i + '),';
                    o1+='module_appelant1(' + module_appelant1 + ')';
                    o1+='module_appele1(' + module_appele1 + ')';
                    o1+='chi_id_parametre(' + elem.rerefence_a_une_grandeur.chi_id_parametre + ' ),';
                    o1+='puiser_avec(' + elem.rerefence_a_une_grandeur.puiser_avec + '),';
                    o1+='__sous_titre_a_afficher(\'' + elem.nom.replace( /\\/g , '\\\\' ).replace( /\'/g , '\'' ) + '\'))))" >?</button>';
                    o1+='            <button class="yy_b1 yy__4"  rev_clic1="m1(n1(__fnt1),f1(raz_zone_et_select1(';
                    o1+='id(' + i + '),';
                    o1+='origine_de_l_appel_liste(' + that.moi + ')';
                    if(elem.champ_texte_associé){
                        o1+='champ_texte_associé(' + elem.champ_texte_associé + ')';
                    }
                    if(elem.champ_libelle_associé){
                        o1+='champ_libelle_associé(' + elem.champ_libelle_associé + ')';
                    }
                    o1+=')))">x</button>';
                    o1+='        </div>';
                    /*  */
                    o1+='        <div style="' + bck + '">';
                    if(valeur_en_cours !== ''){
                        o1+='          <span id="' + elem.champ_libelle_associé + '" style="background-color:yellow;color:red;">!!!!!</span>';
                    }else{
                        o1+='          <span id="' + elem.champ_libelle_associé + '"></span>';
                    }
                    o1+='          <input type="hidden" id="' + i + '" style="border-width:5px;" size="5" value="';
                    o1+=that.__ig1.fi1( valeur_en_cours );
                    o1+='" /> ';
                    o1+='        </div>\r\n';
                }else{
                    if(premiere_zone_affichee === ''){
                        premiere_zone_affichee=i;
                    }
                    let val='';
                    let le_style='';
                    if(le_colis1.__xva
                           && le_colis1.__xva.criteres2
                           && le_colis1.__xva.criteres2.hasOwnProperty( i )
                           && le_colis1.__xva.criteres2[i] !== ''
                    ){
                        derniere_zone_non_vide=i;
                        val=this.fi1( le_colis1.__xva.criteres2[i] );
                        le_style=' style="background:yellow;"';
                    }
                    o1+='<div class="yy_libelle_filtre">' + elem.nom + '</div>';
                    o1+='<div class="yy_champ_filtre1">\r\n';
                    if(elem.genre && elem.genre === 5){
                        o1+='  <input type="hidden" id="' + i + '" value="' + val + '" maxlength="1" />';
                        o1+='  <div class="yy__fil_btns1">';
                        o1+='    <button data-pos=""  data-filtre_zero_id="' + i + '" class="yy_b1 ' + (val === '' ? ( 'yy__4' ) : ( '' )) + '" rev_clic1="m1(n1(__fnt1),f1(filtre_zero_un(id(' + i + '),valeur())))">X</button>';
                        o1+='    <button data-pos="0" data-filtre_zero_id="' + i + '" class="yy_b1 ' + (val === '0' ? ( 'yy__0' ) : ( '' )) + '" rev_clic1="m1(n1(__fnt1),f1(filtre_zero_un(id(' + i + '),valeur(0))))" >0</button>';
                        o1+='    <button data-pos="1" data-filtre_zero_id="' + i + '" class="yy_b1 ' + (val === '1' ? ( 'yy__1' ) : ( '' )) + '" rev_clic1="m1(n1(__fnt1),f1(filtre_zero_un(id(' + i + '),valeur(1))))" >1</button>';
                        o1+='  </div>';
                    }else{
                        o1+='          <input class="yy_input1" type="text" id="' + i + '" value="' + val + '" ' + le_style + ' aria-autocomplete="list" size="' + elem.taille + '" maxlength="64" autocapitalize="off" />';
                    }
                    o1+='</div>';
                }
                o1+='    </div>\r\n';
            }else{
                /* les zones masquées sont plus bas */
            }
        }
        o1+='   <div class="yy_bloc_loupe">';
        o1+='        <button id="yy_bouton_loupe_sous_fenetre2" class="yy_b1" style="margin:auto auto;min-width:' + this.css_dimensions.t_boutons_carres + 'px;min-height:' + this.css_dimensions.t_boutons_carres + 'px;"';
        o1+='  rev_clic1="m1(n1(' + this.moi + '),f1(appel_serveur_pour_zones_sous_liste2(';
        o1+='__num_page(0)';
        o1+=',module_appelant1(' + module_appelant1 + ')';
        o1+=',module_appele1(' + module_appele1 + ')';
        o1+=',nom_champ_dans_parent2(' + nom_champ_dans_parent2 + ')';
        o1+=',__sous_titre_a_afficher(\'' + __sous_titre_a_afficher.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' ) + '\')';
        o1+=',nom_libelle_dans_parent2(' + nom_libelle_dans_parent2 + ')';
        if(chi_id_parametre !== 0){
            o1+=',chi_id_parametre(' + chi_id_parametre + ')';
        }
        if(methode_sur_click2 !== ''){
            o1+=',methode_sur_click2(' + methode_sur_click2 + ')';
        }
        o1+=')))';
        o1+='"';
        o1+='        >' + this.les_svg.loupe + '</button>';
        o1+='     </div>';
        for(let i in that.tableau_des_filtres.sous_liste2){
            if(that.tableau_des_filtres.sous_liste2.masqué === true){
                o1+='     <input type="hidden" id="' + i + '" value="' + that.filtres.sous_liste2[i] + '" />';
            }
        }
        o1+='     <input type="hidden" id="__sous_titre_a_afficher" value="' + this.fi2( __sous_titre_a_afficher ) + '" />';
        o1+='</div>';
        o1+='<div class="yy_navigation_liste">';
        /* bouton page précédente */
        if(le_colis1.__xva.__debut > 0){
            o1+='<button id="vv_ecran_liste_bouton_precedents" class="yy_b1 yy_suivant_precedent_actif" ';
            o1+=' rev_clic1="';
            o1+='fo1(co1(sous_liste2),pm1(m1(n1(' + module_appele1 + '),f1(sous_liste2(';
            o1+='__num_page(' + (le_colis1.__xva.__num_page - 1) + '),';
            o1+='module_appelant1(' + module_appelant1 + '),';
            o1+='module_appele1(' + module_appele1 + '),';
            o1+='nom_champ_dans_parent2(' + nom_champ_dans_parent2 + '),';
            o1+='nom_libelle_dans_parent2(' + nom_libelle_dans_parent2 + ')';
            o1+=',__sous_titre_a_afficher(\'' + __sous_titre_a_afficher.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' ) + '\')';
            if(chi_id_parametre !== 0){
                o1+=',chi_id_parametre(' + chi_id_parametre + ')';
            }
            if(methode_sur_click2 !== ''){
                o1+=',methode_sur_click2(' + methode_sur_click2 + ')';
            }
            o1+=')))))';
            o1+='" ';
            o1+='data-numero_page="0" style="">«</button>';
        }else{
            o1+='<button id="vv_ecran_liste_bouton_precedents" class="yy_b1 yy_suivant_precedent_inactif" style="" >«</button>';
        }
        /* bouton page suivante */
        if(le_colis1.__xva.sous_liste2.nombre > le_colis1.__xva.__debut + le_colis1.__xva.__nbMax){
            o1+='<button id="vv_ecran_liste_bouton_suivants" class="yy_b1 yy_suivant_precedent_actif"  rev_clic1="';
            o1+='fo1(co1(sous_liste2),pm1(m1(n1(' + module_appele1 + '),f1(sous_liste2(';
            o1+='__num_page(' + (le_colis1.__xva.__num_page + 1) + '),';
            o1+='module_appelant1(' + module_appelant1 + '),';
            o1+='module_appele1(' + module_appele1 + '),';
            o1+='nom_champ_dans_parent2(' + nom_champ_dans_parent2 + '),';
            o1+='nom_libelle_dans_parent2(' + nom_libelle_dans_parent2 + ')';
            o1+=',__sous_titre_a_afficher(\'' + __sous_titre_a_afficher.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' ) + '\')';
            if(chi_id_parametre !== 0){
                o1+=',chi_id_parametre(' + chi_id_parametre + ')';
            }
            if(methode_sur_click2 !== ''){
                o1+=',methode_sur_click2(' + methode_sur_click2 + ')';
            }
            o1+=')))))';
            o1+='">»</button>';
        }else{
            o1+='<button id="vv_ecran_liste_bouton_suivants" class="yy_b1 yy_suivant_precedent_inactif" style="" >»</button>';
        }
        o1+='</div>';
        return({
                 /*  */
                "html2" : o1 ,
                "nom_libelle_dans_parent2" : nom_libelle_dans_parent2 ,
                "nom_champ_dans_parent2" : nom_champ_dans_parent2 ,
                "premiere_zone_affichee" : premiere_zone_affichee ,
                "derniere_zone_non_vide" : derniere_zone_non_vide
            });
    }
    /*
      =============================================================================================================
    */
    generique_sous_liste2( mat , d , le_colis1 , nom_du_module_appelant ){
        let l01=mat.length;
        let module_appelant1='';
        let module_appele1='';
        let nom_libelle_dans_parent2='';
        let nom_champ_dans_parent2='';
        let chi_id_parametre=0;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'module_appelant1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appelant1=mat[i + 1][1];
            }else if(mat[i][1] === 'module_appele1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appele1=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_libelle_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_libelle_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_champ_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_champ_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'chi_id_parametre' && mat[i][2] === 'f' && mat[i][8] === 1){
                chi_id_parametre=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(module_appelant1 === nom_du_module_appelant
               && module_appele1 !== ''
               && nom_champ_dans_parent2 !== ''
               && nom_libelle_dans_parent2 !== ''
        ){
            let o1='';
            o1+='<h1 id="vv_titre_sous_liste_2">choisir<!-- module_appele1="' + module_appele1 + '" --></h1>';
            o1+='<div id="vv_contenu_de_sous_liste2"></div>';
            document.getElementById( 'vv_sous_fenetre1' ).style.maxWidth='min( 80vw ,' + parseInt( this.css_dimensions.t_fenetre * 0.8 , 10 ) + 'px )';
            document.getElementById( 'vv_sous_fenetre1' ).style.minWidth='min( 80vw ,' + parseInt( this.css_dimensions.t_fenetre * 0.8 , 10 ) + 'px )';
            this.affiche_sous_fenetre1( o1 );
            /*  */
            let cmd2='';
            cmd2+='m1(n1(' + module_appele1 + '),f1(zones_sous_liste2(';
            cmd2+='nom_champ_dans_parent2(' + nom_champ_dans_parent2 + ')';
            cmd2+=',nom_libelle_dans_parent2(' + nom_libelle_dans_parent2 + ')';
            cmd2+=',module_appele1(' + module_appele1 + ')';
            cmd2+=',module_appelant1(' + module_appelant1 + ')';
            if(chi_id_parametre !== 0){
                cmd2+=',chi_id_parametre(' + chi_id_parametre + ')';
            }
            cmd2+=')))';
            let obj2=this.executer1( cmd2 , le_colis1 , null );
            /*  */
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xer ,"__xme" : 'erreur sous_liste2 0'});
    }
    /*
      =============================================================================================================
    */
    generique_sous_liste_grandeur_pour_insertion( mat , d , le_colis1 , nom_du_module_appelant ){
        let l01=mat.length;
        let module_appelant1='';
        let module_appele1='';
        let nom_libelle_dans_parent2='';
        let nom_champ_dans_parent2='';
        let chi_id_parametre=0;
        let __sous_titre_a_afficher='';
        let methode_sur_click2='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'module_appelant1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appelant1=mat[i + 1][1];
            }else if(mat[i][1] === 'module_appele1' && mat[i][2] === 'f' && mat[i][8] === 1){
                module_appele1=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_libelle_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_libelle_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_champ_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1){
                nom_champ_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'chi_id_parametre' && mat[i][2] === 'f' && mat[i][8] === 1){
                chi_id_parametre=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === '__sous_titre_a_afficher' && mat[i][2] === 'f' && mat[i][8] === 1){
                __sous_titre_a_afficher=mat[i + 1][1];
            }else if(mat[i][1] === 'methode_sur_click2' && mat[i][2] === 'f'){
                let obj1=this.__rev1.m2t( mat , i );
                methode_sur_click2=obj1.__xva;
            }
        }
        if(module_appelant1 !== '' && module_appele1 !== '' && nom_champ_dans_parent2 !== '' && nom_libelle_dans_parent2 !== ''){
            let o1='';
            o1+='<!-- module_appele1="' + module_appele1 + '" -->';
            o1+='<h1 id="vv_titre_sous_liste_2">sélection ' + __sous_titre_a_afficher.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' ) + '</h1>';
            o1+='<div id="vv_contenu_de_sous_liste2">';
            if(le_colis1 !== null && le_colis1.__xva.hasOwnProperty( 'sous_liste2' )){
                let la_methode='m1(n1(__ig1),f1(choisir_dans_sous_fenetre2(';
                if(methode_sur_click2 !== ''){
                    /* n1(bentos1),f1(selectionner_une_grandeur_pour_l_entree_du_bento1(chi_id_ben(9722)))' */
                    if(methode_sur_click2.substr( methode_sur_click2.length - 2 , 2 ) === '))'){
                        la_methode=methode_sur_click2.substr( 0 , methode_sur_click2.length - 2 );
                    }else{
                        debugger;
                    }
                }
                let lst='';
                let les_libelles_complementaires=[];
                const btn1='<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50  100 100"><use xlink:href="#les_svg1_rond_vert1"></use></svg></div>';
                const btn0='<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50  100 100"><use xlink:href="#les_svg1_rond_rouge1"></use></svg></div>';
                for(let i in le_colis1.__xva.sous_liste2){
                    let tup=le_colis1.__xva.sous_liste2[i];
                    lst+='<tr>';
                    lst+='<td style="text-wrap-mode: nowrap;">';
                    if(methode_sur_click2 !== ''){
                        lst+='  <button class="yy_b1 yy__2"  rev_clic1="m1(' + la_methode + 'id2(' + tup.T0_chi_id_grandeur + '))))' + '">=&gt;</button>';
                    }else{
                        let parametres='';
                        parametres+=la_methode;
                        parametres+=' nom_champ_dans_parent2(' + nom_champ_dans_parent2 + ')';
                        parametres+=' nom_libelle_dans_parent2(' + nom_libelle_dans_parent2 + ')';
                        parametres+=' id2(' + tup.T0_chi_id_grandeur + ')';
                        let libelle2='';
                        /* libelle2+='(' + tup.T0_chi_id_grandeur + ') , '; */
                        if(tup.T0_chc_couleur_fond_grandeur !== null){
                            libelle2+='<div style="color:' + tup.T0_chc_couleur_texte_grandeur + ';background:' + tup.T0_chc_couleur_fond_grandeur + ';">';
                            libelle2+=tup.T0_chp_cle_grandeur ? ( this.fi2( tup.T0_chp_cle_grandeur ) ) : ( '' );
                        }else{
                            libelle2+='<div>';
                            libelle2+='' + tup.T0_chp_cle_grandeur ? ( this.fi2( tup.T0_chp_cle_grandeur ) ) : ( '' );
                        }
                        libelle2+='</div>';
                        libelle2+=' ';
                        parametres+=' libelle2(\'';
                        parametres+=this.fi1( libelle2 ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' );
                        parametres+='\')';
                        parametres+=')))';
                        lst+='  <button class="yy_b1 yy__2"  rev_clic1="' + parametres + '">=&gt;</button>';
                    }
                    lst+='</td>';
                    lst+='<td style="text-align:center;">';
                    lst+=this.fi2( tup.T0_chi_id_grandeur );
                    lst+='</td>';
                    lst+='<td style="max-width:24em;overflow:hidden;">';
                    if(tup.T0_chc_couleur_fond_grandeur !== null){
                        lst+='<span style="color:' + tup.T0_chc_couleur_texte_grandeur + ';background:' + tup.T0_chc_couleur_fond_grandeur + '">' + tup.T0_chp_cle_grandeur + '</span>';
                    }else{
                        lst+=tup.T0_chp_cle_grandeur;
                    }
                    lst+='</td>';
                    if(tup.T0_cht_rev_grandeur && tup.T0_cht_rev_grandeur !== ''){
                        let la_grandeur=this.__liste_des_grandeurs[le_colis1.__xva.chi_id_basedd][tup.T0_chi_id_grandeur];
                        lst+='<td>';
                        for(let j in la_grandeur.__liste_des_parametres){
                            let sous_val=la_grandeur.__liste_des_parametres[j];
                            if(sous_val.genre_du_parametre === 5){
                                lst+='<b>' + sous_val.libelle + '</b> : ' + (la_grandeur[sous_val.__nom] === 1 ? ( btn1 ) : ( btn0 )) + '<br />';
                            }else{
                                if(la_grandeur[sous_val.__nom] !== null && la_grandeur[sous_val.__nom] !== ''){
                                    lst+='<b>' + sous_val.libelle + '</b> : ' + this.fi2( la_grandeur[sous_val.__nom] ) + '<br />';
                                }
                            }
                        }
                        lst+='</td>';
                        if(les_libelles_complementaires.length === 0){
                            for(let j in la_grandeur.__liste_des_parametres){
                                let sous_val=la_grandeur.__liste_des_parametres[j];
                                les_libelles_complementaires.push( sous_val.libelle );
                            }
                        }
                    }
                    lst+='</tr>';
                }
                if(lst !== ''){
                    o1+='<div class="yy_conteneur_table">';
                    o1+='<table>';
                    o1+='<tr>';
                    o1+='<th>action</th>';
                    o1+='<th>id</th>';
                    o1+='<th>' + this.fi2( __sous_titre_a_afficher === '' ?
                          ( 
                            'cle'
                          ) : ( 
                            __sous_titre_a_afficher.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' )
                          ) ) + '</th>';
                    o1+='<th style="width:50%;">';
                    for(let i in les_libelles_complementaires){
                        o1+=this.fi2( les_libelles_complementaires[i] ) + ' , ';
                    }
                    o1+='</th>';
                    o1+='</tr>';
                    o1+=lst;
                    o1+='</table>';
                    o1+='</div>';
                }else{
                    o1+=this.la_liste_est_vide();
                }
            }
            o1+='</div>';
            document.getElementById( 'vv_sous_fenetre1' ).style.maxWidth='min( 80vw ,' + parseInt( this.css_dimensions.t_fenetre * 0.8 , 10 ) + 'px )';
            document.getElementById( 'vv_sous_fenetre1' ).style.minWidth='min( 80vw ,' + parseInt( this.css_dimensions.t_fenetre * 0.8 , 10 ) + 'px )';
            this.affiche_sous_fenetre1( o1 );
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xer ,"__xme" : 'erreur sous_liste2 ' + this.__nl2()});
    }
    /*
      =============================================================================================================
    */
    popup_sous_fenetre_lien_parent2( mat , d ){
        let module_appele1='';
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 && module_appele1 === '' ; i=mat[i][12] ){
            if(mat[i][1] === 'pm1' && mat[i][2] === 'f'){
                for( let j=i + 1 ; j < l01 && module_appele1 === '' ; j=mat[j][12] ){
                    if(mat[j][1] === 'm1' && mat[j][2] === 'f'){
                        for( let k=j + 1 ; k < l01 && module_appele1 === '' ; k=mat[k][12] ){
                            if(mat[k][1] === 'f1' && mat[k][2] === 'f'){
                                for( let l=k + 1 ; l < l01 && module_appele1 === '' ; l=mat[l][12] ){
                                    if(mat[l][1] === 'sous_liste2' && mat[l][2] === 'f'){
                                        for( let m=l + 1 ; m < l01 ; m=mat[m][12] ){
                                            if(mat[m][1] === 'module_appele1' && mat[m][2] === 'f' && mat[m][8] === 1 && mat[m + 1][2] === 'c'){
                                                module_appele1=mat[m + 1][1];
                                                break;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'pm1' && mat[i][2] === 'f' && mat[i][8] > 0){
                let obj1=this.__rev1.matrice_vers_source_rev1( mat , i , false , i + 1 );
                if(obj1.__xst === __xsu){
                    let __fo1={};
                    let aa=sessionStorage.getItem( this.cle_lst0 + '_' + module_appele1 );
                    if(aa !== null){
                        let jso=JSON.parse( aa );
                        for(let chp in jso.filtres.sous_liste2){
                            if(chp === '__num_page'){
                                __fo1[chp]=jso.filtres.sous_liste2[chp]=0;
                            }else{
                                if(jso.filtres.sous_liste2.hasOwnProperty( chp ) && jso.filtres.sous_liste2[chp] !== ''){
                                    __fo1[chp]=jso.filtres.sous_liste2[chp];
                                }
                            }
                        }
                    }
                    /* __co1 = COnteneur des données */
                    this.envoyer_un_colis_au_worker( {"__xac" : 'pm1(' + obj1.__xva + ')' ,"__xva" : {"__fo1" : {"sous_liste2" : __fo1} ,"__co1" : 'sous_liste2'}} );
                    return({"__xst" : __xsu});
                }
                return({"__xst" : __xer ,"__xme" : 'erreur popup_sous_fenetre_lien_parent2 0 '});
            }
        }
        return({"__xst" : __xer ,"__xme" : 'erreur popup_sous_fenetre_lien_parent2 1'});
    }
    /*
      =============================================================================================================
    */
    annuler_lien_parent2( mat , d ){
        let module_appele1='';
        let l01=mat.length;
        let id_valeur3='';
        let id_libelle3='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'id_valeur3' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_valeur3=mat[i + 1][1];
            }else if(mat[i][1] === 'id_libelle3' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_libelle3=mat[i + 1][1];
            }
        }
        if(id_libelle3 !== '' && id_valeur3 !== ''){
            document.getElementById( id_valeur3 ).value='';
            this.maj_htm2( id_libelle3 , '' );
            try{
                if(document.getElementById( id_valeur3 ).parentNode.tagName.toUpperCase() === 'LABEL'){
                    let lst=document.getElementById( id_valeur3 ).parentNode.querySelectorAll( '[data-libelle_de="' + id_valeur3 + '"]' );
                    if(lst.length === 1){
                        lst[0].style.fontWeight='';
                        lst[0].style.opacity='0.5';
                    }
                }
            } catch {}
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xer ,"__xme" : 'champs non trouvés pour l\'annulation'});
    }
    /*
      =============================================================================================================
    */
    lien_parent2( module1 , champ_fils , id_span_libelle , module_appelant1 , chi_id_parametre=0 , __sous_titre_a_afficher='' , afficher_bouton_vider=true , valeur_actuelle=null ){
        let o1='';
        o1+='<div class="yy__lst_btns1" style="display:inline-flex;">';
        o1+='    <button class="yy_svg1 yy__1" rev_clic1="m1(n1(__ig1),f1(popup_sous_fenetre_lien_parent2(';
        o1+=' pm1(m1(n1(' + module1 + '),f1(sous_liste2(';
        o1+='  module_appelant1(' + module_appelant1 + ')';
        o1+='  module_appele1(' + module1 + ')';
        o1+='  nom_champ_dans_parent2(' + champ_fils + ')';
        o1+='  nom_libelle_dans_parent2(' + id_span_libelle + ')';
        if(__sous_titre_a_afficher !== ''){
            o1+='  __sous_titre_a_afficher(\'' + __sous_titre_a_afficher.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ).replace( /&apos;/g , '\\&apos;' ) + '\')';
        }
        if(chi_id_parametre !== 0){
            o1+='  chi_id_parametre(' + chi_id_parametre + ')';
        }
        o1+=' ))))';
        o1+=')))" ';
        o1+=valeur_actuelle === null ?
          ( 
            chi_id_parametre === 0 ? ( ' style="opacity:0.7;"' ) : ( ' style="opacity:0.3;"' )
          ) : ( 
            ''
          );
        o1+=' title="selection ' + __sous_titre_a_afficher + '" >' + this.les_svg.dossier + '</button>';
        if(afficher_bouton_vider === true){
            o1+='    <button class="yy_svg1 yy__2" rev_clic1="m1(n1(__ig1),f1(annuler_lien_parent2(id_valeur3(' + champ_fils + '),id_libelle3(' + id_span_libelle + '))))"';
            o1+=valeur_actuelle === null ?
              ( 
                chi_id_parametre === 0 ? ( ' style="opacity:0.7;"' ) : ( ' style="opacity:0.3;"' )
              ) : ( 
                ''
              );
            o1+=' title="annuler" >' + this.les_svg.ensemble_vide + '</button>';
        }
        o1+='</div>';
        return o1;
    }
    /*
      =============================================================================================================
    */
    html_du_label_mod1( nom_du_champ , valeur , libelle , programme , id_parametre , that , pouvoir_annuler , __contexte=null ){
        let o1='';
        if(valeur === undefined && __contexte === 'modifier1'){
            o1+='        <div class="yy__0">ATTENTION, ERREUR DE SQL :  LE CHAMP n\'est pas inclus dans le SELECT</div>';
        }
        o1+='<label for="' + nom_du_champ + '_libelle" class="yy_lib1">';
        o1+='    <div style="display:flex;margin:auto 3px;';
        o1+=valeur === null ? ( 'opacity:0.5;' ) : ( '' );
        o1+='">' + libelle + ' :&nbsp;</div>';
        o1+='    <input type="hidden" value="' + this.fi2( valeur ) + '" id="' + nom_du_champ + '" />';
        o1+='    <div id="' + nom_du_champ + '_libelle" style="display:flex;"';
        o1+=' >';
        if(valeur !== null){
            o1+=this.rendu_lst_grandeur1( 3 , valeur );
        }
        o1+='    </div>';
        o1+=this.lien_parent2( programme , nom_du_champ , nom_du_champ + '_libelle' , that.moi , id_parametre , libelle , pouvoir_annuler , valeur );
        o1+='</label>';
        return o1;
    }
    /*
      =============================================================================================================
    */
    constructor( __version , __le_port , __le_serveur , _CA_ ){
        this.__version=__version;
        this.__le_port=__le_port;
        this.__le_serveur=__le_serveur;
        this._CA_=_CA_;
        this.#liste_des_modules_dynamiques['__ig1']={"objet1" : this};
        import( '/f0?n0=__rev1_.js&__version=' + this.__version ).then( ( m ) => {
                this.__rev1=new m['__rev1']( this );
                this.#liste_des_modules_dynamiques['__rev1']={"objet1" : this.__rev1};
        } );
        import( '/f0?n0=__fnt1_c.js&__version=' + this.__version ).then( ( m ) => {
                this.__fnt1=new m['__fnt1']( [] , 0 , this );
                this.#liste_des_modules_dynamiques['__fnt1']={"objet1" : this.__fnt1};
        } );
        import( '/f0?n0=__fnts_c_et_s_.js&__version=' + this.__version ).then( ( m ) => {
                this.__fnts_c_et_s=new m['__fnts_c_et_s']( [] , 0 , this , 'client' );
                this.#liste_des_modules_dynamiques['__fnts_c_et_s']={"objet1" : this.__fnts_c_et_s};
        } );
        /* console.log('dans __ig1_c.constructor this.__version=' + this.__version + ' , this.__le_port=' + this.__le_port); */
        this.#init1();
        this.css1();
        this.maj_htm2( 'vv_le_body1' , this.#html_initial() );
        this.#la_sous_fenetre1=document.getElementById( 'vv_sous_fenetre1' );
        this.#la_sous_fenetre1.addEventListener( 'click' , function( e ){
                var dim=e.target.getBoundingClientRect();
                if(e.clientX < dim.left || e.clientX > dim.right || e.clientY < dim.top || e.clientY > dim.bottom){
                    try{
                        if( typeof e.target['close'] === 'function'){
                            if(e.target.id === 'vv_sous_sous_fenetre_de_liste2'){
                                e.target.className='';
                                e.target.close();
                                e.target.remove();
                            }else{
                                try{
                                    this.maj_htm1( 'vv_sous_fenetre1' , '' );
                                    e.target.removeAttribute( 'style' );
                                } catch {}
                                e.target.className='';
                                e.target.close();
                            }
                        }
                    } catch {}
                }
            }.bind( this ) );
        this.#vv_div_des_positions_du_curseur=document.createElement( 'div' );
        this.#vv_div_des_positions_du_curseur.id='vv_div_des_positions_du_curseur';
        this.#vv_div_des_positions_du_curseur.setAttribute( 'style' , 'position:absolute;top:60px;left:0px;background:white;display:inline-block;min-height:12px!important;line-height:12px;' );
        this.maj_htm1( this.#vv_div_des_positions_du_curseur , '' );
        document.getElementsByTagName( 'body' )[0].appendChild( this.#vv_div_des_positions_du_curseur );
        this.#__worker=new Worker( "./f0?n0=__worker1_c.js&__version=" + __version , {"type" : 'module'} );
        this.#liste_des_modules_dynamiques['__worker1']={"objet1" : this.#__worker};
        this.#__worker.onerror=function( e ){
            /*
              erreur dans le source du worker
            */
            this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur dans le source du worker<br />'} );
            this.affiche_les_messages();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }.bind( this );
        /*
        */
        this.#__worker.onmessage=function( le_message_recu_du_worker ){
            this.#liste_des_appels_au_serveur.pop();
            let obj1=this.#traite_message_recupere_du_worker( le_message_recu_du_worker );
            if(this.__deverminage === 2){
                this.temps_performance9=performance.now();
                /*
                  setTimeout( function(){
                  console.log( "%cthis.temps_performance9=" + parseInt( this.temps_performance9 - this.temps_performance0 , 10 ) , 'color:red;background:black;' );
                  }.bind( this ) , 0 );
                */
            }
        }.bind( this );
        /*
        */
        let message_a_envoyer={
            "__xac" : 'pm1(m1(n1(__ig1),f1(init0())))' ,
            "__xva" : {
                "__version" : __version ,
                "__le_port" : __le_port ,
                "__le_serveur" : __le_serveur ,
                "__href" : decodeURIComponent( window.location.href ) ,
                "__hash" : decodeURIComponent( window.location.hash ) ,
                "csrfToken" : this.getCookie( "csrf_token" ) ,
                "__parametres" : this.stockage_local['parametres']
            }
        };
        this.envoyer_un_colis_au_worker( message_a_envoyer );
        /*
          si le hash a changé et que la date de dernière navigation a eu lieu plus de 250 ms avant
          alors on recharge la page
        */
        window.addEventListener( "hashchange" , ( event ) => {
                /* console.log(event.oldURL + '\n' + event.oldURL ); */
                let maintenant=performance.now();
                if(maintenant > this.date_derniere_navigation + 500){
                    /* console.log("Hash changed!" , this.date_derniere_navigation ); */
                    if(this.#redirecting === true){
                        this.#redirecting=false;
                        return;
                    }
                    this.#redirecting=false;
                    const hash=window.location.hash.substr( 1 );
                    /* e.g. "#/some-route" */
                    this.executer1( hash );
                    setTimeout( () => {
                            this.#redirecting=false;
                        } , 0 );
                }else{
                    this.#redirecting=false;
                }
        } );
        function debounce( func , wait ){
            let timeout;
            return(function( ...args ){
                    const context=this;
                    clearTimeout( timeout );
                    timeout=setTimeout( () => {
                        func.apply( context , args );
                    } , wait );
                });
        }
        const debouncedResize=debounce( () => {
            this.css1();
        } , 300 );
        window.addEventListener( "resize" , debouncedResize );
        window.addEventListener( "click" , this.quand_clic1.bind( this ) );
        window.addEventListener( "change" , this.quand_change1.bind( this ) );
        window.addEventListener( "input" , this.traite_input1.bind( this ) );
        window.addEventListener( "keyup" , this.traite_touche_haut.bind( this ) );
    }
    /*
      =============================================================================================================
    */
    traite_touche_haut( e ){
        this.derniere_zone_editee=null;
        if(e.target.tagName.toLowerCase() === 'textarea'){
            this.derniere_zone_editee=e.target;
            this.position_dans_la_derniere_zone_editee=this.derniere_zone_editee.selectionStart;
        }
    }
    /*
      =============================================================================================================
    */
    traite_input1( e ){
        console.log( ' traite_input1 changement de valeur de zone input' , e );
        let l_action_rev='';
        let l_element=null;
        if(e && e.target && e.target.hasAttribute( 'rev_chg_ou_ent1' ) && e.target.getAttribute( 'rev_chg_ou_ent1' ) !== ''){
            l_element=e.target;
            l_action_rev=e.target.getAttribute( 'rev_chg_ou_ent1' );
        }
        if(l_action_rev === ''){
            return;
        }
        let obj1=this.__rev1.rev_tcm( l_action_rev );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {
                    "__xst" : __xer ,
                    "__xme" : 'erreur de convertion de source en matrice sur le click <br /><br /><b>' + l_action_rev + '</b><br /><br />' + this.nl2() + '<br />' + obj1.__xme
                } );
            this.affiche_les_messages();
            this.fermer_la_sous_fenetre();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        let mat=obj1.__xva;
        /* ==== appel ici ================================================= */
        let obj=this.__xac( mat , 0 , null , e );
        /* ==== appel ici ================================================= */
        if(obj.__xst === __xer){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : '<b>' + l_action_rev + '</b>  ne provoque pas d\'action fo1() , pm1() ou m1()' + this.nl2()} );
            this.affiche_les_messages();
            this.retablir_les_boutons_masques();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    quand_change1( e ){
        console.log( ' quand_change1 changement de valeur de zone input' , e );
        let l_action_rev='';
        let l_element=null;
        if(e && e.target && e.target.hasAttribute( 'rev_change1' ) && e.target.getAttribute( 'rev_change1' ) !== ''){
            l_element=e.target;
            l_action_rev=e.target.getAttribute( 'rev_change1' );
        }
        if(l_action_rev === ''){
            return;
        }
        let obj1=this.__rev1.rev_tcm( l_action_rev );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {
                    "__xst" : __xer ,
                    "__xme" : 'erreur de convertion de source en matrice sur le click <br /><br /><b>' + l_action_rev + '</b><br /><br />' + this.nl2() + '<br />' + obj1.__xme
                } );
            this.affiche_les_messages();
            this.fermer_la_sous_fenetre();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        let mat=obj1.__xva;
        /* ==== appel ici ================================================= */
        let obj=this.__xac( mat , 0 , null , e );
        /* ==== appel ici ================================================= */
        if(obj.__xst === __xer){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : '<b>' + l_action_rev + '</b> ne provoque pas d\'action fo1() , pm1() ou m1()' + this.nl2()} );
            this.affiche_les_messages();
            this.retablir_les_boutons_masques();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    quand_clic1( e ){
        /* console.log( ' quand_clic1 clic'); */
        let l_action_rev='';
        let l_element=null;
        if(e.target.hasAttribute( 'rev_clic1' ) && e.target.getAttribute( 'rev_clic1' ) !== ''){
            l_element=e.target;
            l_action_rev=e.target.getAttribute( 'rev_clic1' );
        }else{
            l_element=e.target.parentNode;
            let i=50;
            while(i-- > 0 && l_element && l_element.tagName.toLowerCase() !== 'body'){
                if(l_element.hasAttribute( 'rev_clic1' ) && l_element.getAttribute( 'rev_clic1' ) !== ''){
                    l_action_rev=l_element.getAttribute( 'rev_clic1' );
                    break;
                }
                l_element=l_element.parentNode;
            }
        }
        if(l_action_rev === ''){
            this.derniere_zone_editee=null;
            if(e.target.tagName.toLowerCase() === 'textarea'){
                this.derniere_zone_editee=e.target;
                this.position_dans_la_derniere_zone_editee=this.derniere_zone_editee.selectionStart;
            }
            return;
        }
        e.preventDefault();
        let obj1=this.__rev1.rev_tcm( l_action_rev );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {
                    "__xst" : __xer ,
                    "__xme" : 'erreur de convertion de source en matrice sur le click <br /><br /><b>' + l_action_rev + '</b><br /><br />' + this.nl2() + '<br />' + obj1.__xme
                } );
            this.affiche_les_messages();
            this.fermer_la_sous_fenetre();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        l_element.classList.add( 'yy_invisible' );
        if(this.#liste_des_appels_au_serveur.length > 0){
            this.ajoute_message( {"__xst" : __xal ,"__xme" : 'Un appel au serveur est déjà en cours '} );
            this.affiche_les_messages();
        }
        try{
            this.maj_htm2( 'vv_div_des_positions_du_curseur' , '' );
        } catch {}
        this.#boutons_masques_avant_appel.push( l_element );
        let mat=obj1.__xva;
        /* ==== appel ici ================================================= */
        let obj=this.__xac( mat , 0 , null , e );
        /* ==== appel ici ================================================= */
        if(obj.__xst === __xer){
            this.ajoute_message( {
                    "__xst" : __xer ,
                    "__xme" : 'le source de quand_clic1 :<br /><b>' + l_action_rev + '</b><br /> ne provoque pas d\'action fo1() , pm1() ou m1()' + this.nl2()
                } );
            this.affiche_les_messages();
            this.retablir_les_boutons_masques();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_inner1( nom_de_zone , contenu_html1 ){
        function debounce2( fn , wait ){
            let timeout;
            return(function( ...args ){
                    clearTimeout( timeout );
                    timeout=setTimeout( () => {
                        return(fn.apply( this , args ));
                    } , wait );
                });
        }
        const onResize=debounce2( ( width , height ) => {
            /*
              
            */
            let nom_des_zones=['vv_ecran_creation_zone_boutons','vv_ecran_modification_zone_boutons','vv_ecran_suppression_zone_boutons'];
            for(let i in nom_des_zones){
                let tt=document.getElementById( nom_des_zones[i] );
                if(tt && tt.style.display !== 'none'){
                    this.repositionner_les_boutons_action( nom_des_zones[i] );
                    break;
                }
            }
        } , 300 );
        /* 300ms debounce delay */
        const observer=new ResizeObserver( ( entries ) => {
            for(let entry of entries){
                const { width  , height }=entry.contentRect;
                onResize( width , height );
            }
        } );
        /* console.log(`Textarea resized to: ${width}px × ${height}px`); */
        try{
            let tt=document.getElementById( nom_de_zone );
            this.maj_htm1( tt , contenu_html1 );
            let lst=tt.getElementsByTagName( 'textarea' );
            for( let i=0 ; i < lst.length ; i++ ){
                observer.observe( tt );
            }
            let lst1=document.querySelectorAll( "[data-editeur1]" );
            for( let i=0 ; i < lst1.length ; i++ ){
                if(!lst1[i].getAttribute( 'data-rev_event' )){
                    lst1[i].addEventListener( 'blur' , this.#blur_sur_editeur1.bind( this ) );
                    lst1[i].addEventListener( 'mouseup' , this.#mouse_up_sur_editeur1.bind( this ) );
                    lst1[i].addEventListener( 'keyup' , this.#analyse_key_up_editeur1.bind( this ) );
                    lst1[i].setAttribute( "data-rev_event" , "1" );
                }
            }
        }catch(e){
            console.error( 'erreur de maj de "' + nom_de_zone + '"' + e.stack );
        }
    }
    /*
      =============================================================================================================
    */
    repositionner_les_boutons_action( nom_de_zone_contenant_le_boutons ){
        if(window.innerWidth >= this.css_dimensions.t_fenetre){
            let a=parseInt( (window.innerWidth - this.css_dimensions.t_fenetre) / 2 , 10 );
            document.getElementById( nom_de_zone_contenant_le_boutons ).style.right=a + 'px';
        }
        let nom_de_zone_complement='';
        if(nom_de_zone_contenant_le_boutons === 'vv_ecran_creation_zone_boutons'){
            nom_de_zone_complement='vv_ecran_creation_zone_complement';
        }else if(nom_de_zone_contenant_le_boutons === 'vv_ecran_modification_zone_boutons'){
            nom_de_zone_complement='vv_ecran_modification_zone_complement';
        }else if(nom_de_zone_contenant_le_boutons === 'vv_ecran_suppression_zone_boutons'){
            nom_de_zone_complement='vv_ecran_suppression_zone_complement';
        }
        if(nom_de_zone_complement !== ''){
            let gbcr=document.getElementById( nom_de_zone_complement ).getBoundingClientRect();
            let position_bas=gbcr.bottom;
            let hauteur_disponible_de_l_ecran=window.innerHeight - this.css_dimensions.h_barre - this.css_dimensions.h_barre - this.css_dimensions.hauteur_lgn_avec_pad_et_bordure;
            /* console.log( 'position_bas=' + position_bas + ' hauteur_disponible_de_l_ecran=' + hauteur_disponible_de_l_ecran ); */
            if(position_bas > hauteur_disponible_de_l_ecran){
                /* il mettre le bouton en bas à droite de la fenetre */
                document.getElementById( nom_de_zone_contenant_le_boutons ).style.bottom=this.css_dimensions.h_barre + 'px';
            }else{
                /* il faut remonter un peu le bouton */
                let hauteur=window.innerHeight - position_bas - this.css_dimensions.hauteur_lgn_avec_pad_et_bordure;
                document.getElementById( nom_de_zone_contenant_le_boutons ).style.bottom=hauteur + 'px';
            }
        }
    }
    /*
      =============================================================================================================
      https://stackoverflow.com/questions/36721830/convert-hsl-to-rgb-and-hex
    */
    hslToHex( h , s , l ){
        l/=100;
        const a=(s * Math.min( l , 1 - l )) / 100;
        const f=( n ) => {
            const k=(n + h / 30)% 12;
            const color=l - a * Math.max( Math.min( k - 3 , 9 - k , 1 ) , -1 );
            return(Math.round( 255 * color ).toString( 16 ).padStart( 2 , '0' ));
            /* convert to Hex and prefix "0" if needed */
        };
        return("#" + f( 0 ) + "" + f( 8 ) + "" + f( 4 ) + "");
    }
    /* ===================================================================================================================== */
    obtenir_la_largeur_des_barres_de_scroll(){
        /* setup globalScrollWidth1 */
        const body=document.getElementsByTagName( 'body' )[0];
        const div=document.createElement( "div" );
        div.style.width='100px';
        div.style.height='100px';
        div.style.overflow='auto';
        div.style.opacity=0.01;
        /* on choisit une larheur fine pour les scrollbar */
        div.style.scrollbarWidth='thin';
        body.appendChild( div );
        const bag=document.createElement( "div" );
        const att1='width:101px;height:101px;overflow:auto;';
        bag.style.width='101px';
        bag.style.height='101px';
        bag.style.overflow='auto';
        div.appendChild( bag );
        div.scrollTop=100;
        let globalScrollWidth1=div.scrollTop - 1;
        div.removeChild( bag );
        body.removeChild( div );
        return globalScrollWidth1;
    }
    /*
      =============================================================================================================
      Attention, ne pas mettre de retour chariot + ligne 0D0A à la fin des lignes css
    */
    css1(){
        const largeir_max=1400;
        let largeur_reelle_de_l_ecran=window.innerWidth;
        let largeur_des_barres_de_scroll_de_l_ecran=this.obtenir_la_largeur_des_barres_de_scroll();
        let largeur_disponible_de_l_ecran=largeur_reelle_de_l_ecran - largeur_des_barres_de_scroll_de_l_ecran;
        /* console.log("largeur_reelle_de_l_ecran=",largeur_reelle_de_l_ecran + '-' + largeur_des_barres_de_scroll_de_l_ecran+'='+largeur_disponible_de_l_ecran ); */
        /* let largeur_du_m=t_police-2; */
        /*
          police verdana => largeur mesurée de 10 "M" jusqu'au 11em M en px => largeur sélectionnée pour largeur_du_m
          12 => 113px => 11.3
          14 => 119px => 12
          16 => 135px => 13.5
          18 => 152px => 15.2
          20 => 169px => 16.9 
          22 => 185px => 18.5
        */
        let t_police=parseInt( this.stockage_local.aspect['--t_police']['valeur'] , 10 );
        let largeur_du_m=t_police - 2;
        /* largeur de la date 0000-00-00 en px il faut ajouter le rembourrage et le bord */
        let larg_de_date=71;
        /* largeur de l'heure 00:00:00 en px il faut ajouter le rembourrage et le bord */
        let larg_de_heure=56;
        /* largeur d'un caractère numérique il ne faut PAS ajouter le rembourrage et le bord */
        let larg_de_num=7.5;
        if(t_police === 12){
            largeur_du_m=10.3;
            larg_de_date=71;
            larg_de_heure=56;
            larg_de_num=7.5;
        }else if(t_police === 14){
            largeur_du_m=11.9;
            larg_de_date=83;
            larg_de_heure=65;
            larg_de_num=8.9;
        }else if(t_police === 16){
            largeur_du_m=13.5;
            larg_de_date=95;
            larg_de_heure=74;
            larg_de_num=10.2;
        }else if(t_police === 18){
            largeur_du_m=15.2;
            larg_de_date=106;
            larg_de_heure=83;
            larg_de_num=11.4;
        }else if(t_police === 20){
            largeur_du_m=16.9;
            larg_de_date=118;
            larg_de_heure=93;
            larg_de_num=12.7;
        }else if(t_police === 22){
            largeur_du_m=18.8;
            larg_de_date=130;
            larg_de_heure=102;
            larg_de_num=14.0;
        }else if(t_police === 24){
            largeur_du_m=20.2;
            larg_de_date=144;
            larg_de_heure=115;
            larg_de_num=15.2;
        }
        let t_padding=parseInt( this.stockage_local.aspect['--t_padding']['valeur'] , 10 );
        let t_pad_inp=parseInt( this.stockage_local.aspect['--t_pad_inp']['valeur'] , 10 );
        if(t_pad_inp < t_padding){
            t_pad_inp=t_padding;
        }
        let t_border=parseInt( this.stockage_local.aspect['--t_border']['valeur'] , 10 );
        let t_input_border=parseInt( this.stockage_local.aspect['--t_input_border']['valeur'] , 10 );
        let largeur_inpf=parseInt( 10 * (largeur_du_m * 6 + 2 * t_input_border + 2 * t_pad_inp + 2) ) / 10;
        let t_marge_gd=parseInt( this.stockage_local.aspect['--t_marge_gd']['valeur'] , 10 );
        let t_marge_hb=parseInt( this.stockage_local.aspect['--t_marge_hb']['valeur'] , 10 );
        let t_rayon_b=parseInt( this.stockage_local.aspect['--t_rayon_b']['valeur'] , 10 );
        let t_fenetre=parseInt( this.stockage_local.aspect['--t_fenetre']['valeur'] , 10 );
        if(largeur_disponible_de_l_ecran < largeir_max){
            t_fenetre=largeur_disponible_de_l_ecran;
        }else{
            t_fenetre=largeir_max;
        }
        let c_couleur1=parseInt( this.stockage_local.aspect['--c_couleur1']['valeur'] , 10 );
        let fond_est_gris=parseInt( this.stockage_local.aspect['--fond_est_gris']['valeur'] , 10 );
        let line_height=parseInt( t_police * 1.1 * 100 , 10 ) / 100;
        /* console.log('line_height='+line_height) */
        const largeur_zone_gauche_edition=150;
        const hauteur_zone_input=t_police + 2 * t_pad_inp + 2 * t_input_border;
        let hauteur_bouton=t_police + 2 + 2 * t_padding + 2 * t_border;
        /* console.log( 'hauteur_bouton=' + hauteur_bouton , t_police , t_police + 2 , t_padding , t_border ,  typeof t_border ); */
        let largeur_max_inp_avec_boutons=0;
        if(largeur_disponible_de_l_ecran >= this.largeur_ecran_limite){
            let largeur_dispo_zone_droite=largeur_disponible_de_l_ecran - largeur_zone_gauche_edition - 2 * t_border;
            largeur_max_inp_avec_boutons=largeur_dispo_zone_droite - (10 * t_marge_gd + 4 * hauteur_bouton);
            /* console.log( "%clargeur_max_inp_avec_boutons=" + largeur_max_inp_avec_boutons + ' ' + largeur_dispo_zone_droite + ' ' + hauteur_bouton , 'background:yellow;' ); */
            /* ecran large */
        }else{
            largeur_max_inp_avec_boutons=largeur_disponible_de_l_ecran - (2 * t_border + 10 * t_marge_gd + 4 * hauteur_bouton);
            /* console.log( "%clargeur_max_inp_avec_boutons=" + largeur_max_inp_avec_boutons , 'background:yellow;' ); */
        }
        /*
          la hauteur d'une zone input conditionne la hauteur d'une zone de bouton
          car juste après une zone input, on met des boutons
        */
        /*
          if(hauteur_zone_input === hauteur_bouton ){
          console.log("hauteur_zone_input=" + hauteur_zone_input + "hauteur_bouton=" + hauteur_bouton );
          }else if(hauteur_zone_input < hauteur_bouton ){
          console.log("%chauteur_zone_input=" + hauteur_zone_input + "hauteur_bouton=" + hauteur_bouton , 'background:lime;');
          }else if(hauteur_zone_input > hauteur_bouton ){
          console.log("%chauteur_zone_input=" + hauteur_zone_input + "hauteur_bouton=" + hauteur_bouton , 'background:pink;');
          hauteur_bouton=hauteur_zone_input;
          }
        */
        let couleur0hex=null;
        /* input , textarea */
        let couleur1hex=null;
        /* fond-clair clair ( haut de page ) */
        let couleur2hex=null;
        /* fond-clair foncé ( bas de page ) */
        let couleur3hex=null;
        /* fond-clair foncé ( bas de page ) */
        let couleur7hex=null;
        /* fond-foncé clair ( haut de bouton ) */
        let couleur4hex=null;
        /* fond-foncé foncé ( bas de bouton ) */
        let couleur5hex=null;
        /* fond-foncé plus clair ( menu sélectionné ) */
        let couleur6hex=null;
        /* 8 couleur bordure des zones filtres */
        let couleur8hex=null;
        /* couleur font */
        if(fond_est_gris > 0){
            /* 0 le plus clair input , textarea */
            couleur0hex='#f7f7f7';
            /* 1 fond-clair clair ( haut de page ) , couleur police de caractère clair ( dans boutons ) */
            couleur1hex='#eceff1';
            /* 2 fond-clair foncé ( bas de page ) */
            couleur2hex='#dbdee0';
            /* 7 fond-clair foncé foncé ( bas de page ) */
            couleur7hex='#dbdee0';
            /* 3 fond-foncé clair ( haut de bouton ) */
            couleur3hex='#b0bec5';
            /* 4 fond-foncé foncé ( bas de bouton ) */
            couleur4hex='#607d8b';
            /* 5 fond-foncé plus clair ( menu sélectionné ) */
            couleur5hex='#909090';
            /* 6 couleur police de catactère foncée */
            couleur6hex='#384a52';
            /* 8 couleur bordure des zones filtres */
            couleur8hex='#e1e1e1';
        }else{
            couleur0hex=this.hslToHex( c_couleur1 , 100 , 98 );
            couleur1hex=this.hslToHex( c_couleur1 , 100 , 97 );
            couleur2hex=this.hslToHex( c_couleur1 , 100 , 94 );
            couleur7hex=this.hslToHex( c_couleur1 , 100 , 92 );
            couleur3hex=this.hslToHex( c_couleur1 , 100 , 30 );
            couleur4hex=this.hslToHex( c_couleur1 , 100 , 15 );
            couleur5hex=this.hslToHex( c_couleur1 , 100 , 40 );
            couleur6hex=this.hslToHex( c_couleur1 , 100 , 10 );
            couleur8hex=this.hslToHex( c_couleur1 , 100 , 90 );
        }
        let hauteur_ligne_btn_svg=t_police - 2;
        let hauteur_ligne=t_police + 2;
        let hauteur_lgn_avec_padding=hauteur_ligne + 2 * t_padding;
        let hauteur_lgn_avec_pad_et_bordure=hauteur_lgn_avec_padding + 2 * t_border;
        let hauteur_lgn_avec_pad_et_bord_et_marge=hauteur_lgn_avec_pad_et_bordure + 2 * t_marge_hb;
        let hauteur_lgn_avec_pad_et_bord_et_marg_et_scrol=hauteur_lgn_avec_pad_et_bord_et_marge + 10;
        /*
          let xtt='\nhauteur_lgn_avec_padding=' + hauteur_lgn_avec_padding + ' (t_padding=' + t_padding + ')';
          xtt+='\nhauteur_lgn_avec_pad_et_bordure=' + hauteur_lgn_avec_pad_et_bordure + ' (t_border=' + t_border + ')';
          xtt+='\nhauteur_lgn_avec_pad_et_bord_et_marge=' + hauteur_lgn_avec_pad_et_bord_et_marge + ' (t_marge_hb=' + t_marge_hb + ')';
        */
        /* console.log( '%chauteur_ligne=' + hauteur_ligne , 'background:yellow;color:red;' , xtt ); */
        /* let h_barre=hauteur_lgn_avec_pad_et_bord_et_marg_et_scrol; */
        /* let h_barre=hauteur_lgn_avec_pad_et_bord_et_marg_et_scrol; */
        let h_barre=hauteur_bouton + 2 * t_marge_hb + largeur_des_barres_de_scroll_de_l_ecran;
        /* console.log( '%ch_barre=' + h_barre , 'background:yellow;color:red;' ); */
        let hauteur_ligne_paragraphe=hauteur_ligne;
        let hauteur_mini_bouton=hauteur_ligne + 2 * t_padding;
        let hauteur_mini_b_svg=hauteur_ligne + 2 * t_border;
        let taille_bouton_carre=h_barre - 2 * t_marge_hb;
        let espace_1_boutons_carres=1 * taille_bouton_carre;
        let espace_2_boutons_carres=2 * taille_bouton_carre;
        let hauteur_max_textarea='80vh';
        this.css_dimensions={
             /*  */
            "h_barre" : h_barre ,
            "t_padding" : t_padding ,
            "hauteur_max_textarea" : 80 ,
            "t_border" : t_border ,
            "t_police" : t_police ,
            "t_boutons_carres" : taille_bouton_carre ,
            "t_pad_inp" : t_pad_inp ,
            "t_rayon_b" : t_rayon_b ,
            "t_fenetre" : t_fenetre ,
            "hauteur_lgn_avec_pad_et_bordure" : hauteur_lgn_avec_pad_et_bordure ,
            "largeur_du_m" : largeur_du_m ,
            "largeur_inpf" : largeur_inpf ,
            "largeur_disponible_de_l_ecran" : largeur_disponible_de_l_ecran ,
            "largeur_max_inp_avec_boutons" : largeur_max_inp_avec_boutons ,
            "t_input_border" : t_input_border ,
            "t_de_date" : larg_de_date + 2 * t_pad_inp + 2 * t_pad_inp ,
            "t_de_heure" : larg_de_heure + 2 * t_pad_inp + 2 * t_pad_inp ,
            "t_de_num" : larg_de_num
        };
        let t='';
        t+='*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;font-family:verdana;}';
        t+='html{min-height:100%;overscroll-behavior: none;}';
        t+='body{';
        t+=' --t_police:' + t_police + 'px;';
        t+=' --largeur_du_m:' + largeur_du_m + 'px;';
        t+=' --largeur_inpf:' + largeur_inpf + 'px;';
        t+=' --t_fenetre:' + t_fenetre + 'px;';
        t+=' --t_padding:' + t_padding + 'px;';
        t+=' --t_border:' + t_border + 'px;';
        t+=' --t_input_border:' + t_input_border + 'px;';
        t+=' --t_marge_gd_plus:' + t_marge_gd + 'px;';
        t+=' --t_marge_gd_moins:-' + t_marge_gd + 'px;';
        t+=' --t_marge_hb_plus:' + t_marge_hb + 'px;';
        t+=' --t_marge_hb_moins:-' + t_marge_hb + ';';
        t+=' --t_rayon_b:' + t_rayon_b + 'px;';
        t+=' --c_couleur1:' + c_couleur1 + 'deg;';
        t+=' --c_coul_fond1:' + couleur1hex + ';';
        /* fond-clair clair ( haut de page ) */
        t+=' --c_coul_fond2:' + couleur2hex + ';';
        /* fond-clair foncé ( bas de page ) */
        t+=' --c_coul_fond3:' + couleur3hex + ';';
        /* fond-foncé clair ( haut de bouton ) */
        t+=' --c_coul_fond4:' + couleur4hex + ';';
        /* fond-foncé foncé ( bas de bouton ) */
        t+=' --c_coul_fond5:' + couleur5hex + ';';
        t+=' --c_coul_fond8:' + couleur8hex + ';';
        /* fond-foncé plus clair ( menu sélectionné ) */
        t+=' --t_pad_inp:' + t_pad_inp + 'px;';
        t+=' --h_ligne_bouton:' + hauteur_ligne + 'px;';
        t+=' --h_ligne_bouton_moins:-' + hauteur_ligne + 'px;';
        t+=' --h_ligne_paragraphe:' + hauteur_ligne_paragraphe + 'px;';
        t+=' --h_mini_but:' + hauteur_bouton + 'px;';
        t+=' --h_but_plus_marge:' + (hauteur_bouton + t_marge_hb) + 'px;';
        t+=' --h_barre:' + h_barre + 'px;';
        let h_bloupe=(h_barre + hauteur_ligne) - 2 * t_marge_hb - 2 * t_border - 2 * t_pad_inp - 1;
        t+=' --h_bloupe:' + h_bloupe + 'px;';
        t+=' --t_boutons_carres:' + taille_bouton_carre + 'px;';
        t+=' --t_1boutons_carres:' + espace_1_boutons_carres + 'px;';
        t+=' --t_2boutons_carres:' + espace_2_boutons_carres + 'px;';
        t+=' --t_hauteur_input1:' + (t_police + 2 * t_pad_inp + 2 * t_border) + 'px;';
        t+=' --largeur_disponible_de_l_ecran:' + largeur_disponible_de_l_ecran + 'px;';
        t+=' --largeur_max_inp_avec_boutons:' + largeur_max_inp_avec_boutons + 'px;';
        /* B0BEC5;'; */
        t+=' --c_coul_1:rgba(236,239,241,1);';
        /* #eceff1 */
        t+=' --c_coul_2:rgba(219,222,224,1);';
        /* #dbdee0 */
        t+=' --c_coul_3:rgba(176,190,197,1);';
        /* #b0bec5 */
        t+=' --c_coul_4:rgba( 96,125,139,1);';
        /* #607D8B */
        t+=' --c_coul_5:rgba( 96,125,139,1);';
        t+='   color:' + couleur6hex + ';';
        t+='   font-family:verdana;';
        t+='   font-size:' + t_police + 'px;';
        t+='   line-height:' + line_height + 'px;';
        t+='   max-width:' + t_fenetre + 'px;';
        t+='   margin:0 auto;';
        t+='   overflow-y: scroll;';
        /* #95adb9  est entre #B0BEC5 et #607D8B */
        /* #B0BEC5, #607D8B */
        t+='   background: linear-gradient(to bottom, ' + couleur1hex + ' 0%, ' + couleur2hex + ' 100%);';
        /* permet d'éviter un rechargement de la page ( reload ) quand on drague trop :-]] */
        t+='   overscroll-behavior: contain;';
        t+='}';
        t+='html, textarea, div, pre {';
        t+='   scrollbar-width:thin;';
        t+='   scrollbar-color: ' + couleur3hex + ' ' + couleur1hex + ' ;';
        t+='}';
        t+='.yy__bcar1{';
        t+='    min-width:' + taille_bouton_carre + 'px;';
        t+='    max-width:' + taille_bouton_carre + 'px;';
        t+='    /* si on ne met pas ce "display:inline-block;" ci-dessous alors les boutons svg ne s\'affichent pas sur ipad et les vieux navigateurs */';
        t+='    display:inline-block;';
        t+='    margin-top:' + t_marge_hb + 'px;';
        t+='    margin-bottom:' + t_marge_hb + 'px;';
        t+='    border:' + t_border + 'px ' + couleur0hex + ' outset;';
        t+='    cursor:pointer;';
        t+='    padding: 0;';
        t+='    background-image: linear-gradient(to bottom, var(--c_coul_fond3) 0%, var(--c_coul_fond4) 100%);';
        t+='}';
        t+='#vv_haut_de_page{';
        t+='   margin:0 auto;';
        t+='   height:' + h_barre + 'px;';
        t+='   position:absolute;';
        t+='   top:0;';
        t+='   z-index:1;';
        t+='}';
        t+='.yy_lib1{';
        t+='display:inline-flex;margin-left:3px;border: ' + t_border + 'px ' + couleur3hex + ' solid;margin:3px;';
        t+='}';
        t+='#vv_messages{';
        t+='   position: fixed;';
        t+='   top: ' + h_barre + 'px;';
        t+='   min-height: ' + hauteur_bouton + 'px;';
        t+='   max-height: 20vh;';
        t+='   width: ' + t_fenetre + 'px;';
        t+='   background-color: blue;';
        t+='   overflow-y: scroll;';
        t+='   z-index: 1;';
        t+='}';
        t+='#vv_contenu_principal{';
        t+='   margin: 0 auto;';
        t+='   min-height: 100vh;';
        t+='   padding-top: ' + (h_barre + t_police / 2) + 'px;';
        t+='   padding-bottom: ' + h_barre + 'px;';
        t+='   background:linear-gradient(to bottom, ' + couleur1hex + ' 0%, ' + couleur2hex + ' 100%);';
        t+='   max-width:' + t_fenetre + 'px;';
        t+='}';
        t+='#vv_pied_de_page{';
        t+='   margin: 0 auto;';
        t+='   display:flex;';
        t+='   position:fixed;';
        t+='   bottom:0;';
        t+='   width:100%;';
        t+='   z-index:1000;';
        t+='   background-image:linear-gradient(to bottom, var(--c_coul_fond3), var(--c_coul_fond4));';
        t+='   justify-content:space-evenly;';
        t+='   height:' + h_barre + 'px;';
        t+='   max-width:' + t_fenetre + 'px;';
        t+='   overflow:hidden;';
        t+='}';
        t+='#vv_nav{';
        t+='   display:flex;';
        t+='   position:fixed;';
        t+='   top:0;';
        t+='   width:100%;';
        t+='   background-image:linear-gradient(to bottom, var(--c_coul_fond3), var(--c_coul_fond4));';
        t+='   box-shadow:0px 2px 5px var(--c_coul_3);';
        t+='   justify-content:space-around;';
        t+='   height:' + h_barre + 'px;';
        t+='   max-width:calc( min( ' + t_fenetre + 'px , 100vw));';
        t+='}';
        t+='#vv_nav_gauche{';
        t+='   display:flex;';
        t+='   min-width:var(--t_2boutons_carres);';
        t+='   max-width:var(--t_2boutons_carres);';
        t+='   overflow:hidden;';
        t+='}';
        t+='#vv_nav_centre{';
        t+=' flex-grow: 1;';
        t+=' justify-items: center;';
        t+=' display: flex;';
        t+=' overflow-x: scroll;';
        t+=' scrollbar-color: ' + couleur3hex + ' ' + couleur4hex + ';';
        t+='}';
        /*  */
        t+='#vv_nav_centre_defilement{';
        t+='   display:flex;';
        t+='   flex-grow:1;';
        t+='   justify-content:space-around;';
        /* fit content permet de ne pas avoir d'erreur sur la largeur de défilement sur certains appareils */
        t+='   width: fit-content;';
        t+='   overflow-x: visible;';
        t+='}';
        t+='#vv_nav_centre_defilement div{';
        t+='   min-width: fit-content;';
        t+='}';
        t+='#vv_nav_centre_defilement div>svg{';
        t+='   min-width: var(--h_ligne_bouton);';
        t+='}';
        t+='';
        /*  */
        t+='.vv_nav_centre_defilement{';
        t+='   display:flex;';
        t+='   flex-grow:1;';
        t+='   justify-content:space-around;';
        /* fit content permet de ne pas avoir d'erreur sur la largeur de défilement sur certains appareils */
        t+='   width: fit-content;';
        t+='   overflow-x: visible;';
        t+='}';
        t+='.vv_nav_centre_defilement div{';
        /* t+='   min-width: fit-content;'; */
        t+='   min-width: max-content;';
        t+='}';
        t+='.vv_nav_centre_defilement div>svg{';
        t+='   min-width: var(--h_ligne_bouton);';
        t+='}';
        /*  */
        t+='#vv_nav_droite{';
        t+='   display:flex;';
        t+='   min-width:var(--t_2boutons_carres);';
        t+='   max-width:var(--t_2boutons_carres);';
        t+='   justify-content:flex-end;';
        t+='   overflow:hidden;';
        t+='}';
        t+='.yy_b1{';
        t+='    display: inline-block;';
        t+='    background-image: linear-gradient(to bottom, var(--c_coul_fond3) 0% , var(--c_coul_fond4) 100%);';
        t+='    border-radius: ' + t_rayon_b + 'px;';
        t+='    border-width: ' + t_border + 'px;';
        t+='    border-color: ' + couleur7hex + ';';
        t+='    border-style: outset;';
        t+='    color: ' + couleur1hex + ';';
        t+='    cursor: pointer;';
        t+='    outline: none;';
        t+='    touch-action: manipulation;';
        t+='    min-width: ' + hauteur_bouton + 'px;';
        t+='    text-decoration: none;';
        t+='    text-align: center;';
        t+='    user-select: none;';
        t+='    min-height: ' + hauteur_bouton + 'px;';
        t+='    max-height: ' + hauteur_bouton + 'px;';
        t+='    margin: ' + t_marge_hb + 'px ' + t_marge_gd + 'px ' + t_marge_hb + 'px ' + t_marge_gd + 'px;';
        t+='    max-width: ' + parseInt( (2 * t_fenetre) / 3 , 10 ) + 'px;';
        t+='    overflow-x: hidden;';
        t+='    overflow-y: hidden;';
        t+='    padding:' + t_padding + 'px;';
        t+='    line-height:' + line_height + 'px;';
        t+='}';
        t+='.yy_svg1{';
        t+='    display: inline-block;';
        t+='    background-image: linear-gradient(to bottom, var(--c_coul_fond3) 0% , var(--c_coul_fond4) 100%);';
        t+='    border-radius: ' + t_rayon_b + 'px;';
        t+='    border-width: ' + t_border + 'px;';
        t+='    border-color: ' + couleur7hex + '; ';
        t+='    border-style: outset;';
        t+='    color: ' + couleur1hex + ';';
        t+='    cursor: pointer;';
        t+='    outline: none;';
        t+='    touch-action: manipulation;';
        t+='    min-width: ' + hauteur_bouton + 'px;';
        t+='    text-decoration: none;';
        t+='    text-align: center;';
        t+='    user-select: none;';
        t+='    min-height: ' + hauteur_bouton + 'px;';
        t+='    max-height: ' + hauteur_bouton + 'px;';
        t+='    margin: ' + t_marge_hb + 'px ' + t_marge_gd + 'px ' + t_marge_hb + 'px ' + t_marge_gd + 'px;';
        t+='    max-width: ' + hauteur_bouton + 'px;';
        t+='    overflow-x: hidden;';
        t+='    overflow-y: hidden;';
        t+='}';
        /* t+='.yy_svg1>svg{transform : translate(0px, 0px);}'; */
        /*
          pour la ligne des boutons dans le action td
          pour les td avec une ligne de bouton on ne met pas 2*t_border mais 1*t_border car on a un border collapse
        */
        t+='.yy_act1{';
        t+='    display : inline-block;';
        t+='    width : max-content;';
        t+='}';
        /*
          pour les boutons svg en ligne
        */
        t+='.yy_svg0{';
        t+=' display:inline-block;';
        t+=' width:var(--t_police);';
        t+=' transform:translate(0px,' + parseInt( t_police / 5 , 10 ) + 'px);';
        t+='}';
        /*
          pour les boutons qui contiennent quelques caractères  
        */
        t+='.rev_b_ctxt{';
        /* t+='   max-height : fit-content;'; */
        /* t+='   max-height : fit-content;'; */
        t+='}';
        /*
          essai 1 : pour le menu du haut sur ipad
        */
        t+='.yy_btn_large{display:inline-block;white-space: wrap;inline-size:unset;max-height: 6em;}';
        t+='#vv_nav_centre .yy_b1{';
        t+='   width: fit-content;';
        t+='}';
        /*
          lors de la conception d'un menu
        */
        t+='.rev_svg_dans_menu0{';
        t+='   max-height: ' + hauteur_bouton + 'px;';
        t+='   min-height: ' + hauteur_bouton + 'px;';
        t+='   background: rgba(0,0,0,0.2);';
        t+='}';
        /*
          lors de l'utilisation d'un menu
        */
        t+='.rev_svg_dans_menu1{';
        t+='}';
        t+='.yy_b1:hover{box-shadow:0px 0px 5px red;}';
        t+='.yy_b1:active,.yy_b1_actif,.yy_svg1:active{';
        t+=' border-width:' + t_border + 'px;';
        t+=' border-style:inset;';
        t+=' background: var(--c_coul_fond5);';
        t+='}';
        t+='.yy_b1:focus,.yy_svg1:focus{box-shadow:0px 0px 8px red;outline: none;}';
        t+='/*0 : erreur rouge */';
        t+='.yy__0,.yy__xer{color:#FFFF33;background:linear-gradient(to bottom, #FF3030, #C01010);}';
        t+='.yy__0_inactif{border-style: dashed;background: ' + couleur3hex + ';opacity: 0.5;}';
        t+='/*1 : succes vert */';
        t+='.yy__1,.yy__xsu{color:#556B2F;background:linear-gradient(to bottom, #7FFF00, #5DBB00);}';
        t+='.yy__1_inactif{border-style: dashed;background: ' + couleur3hex + ';opacity: 0.5;}';
        t+='/*2 : alarme orange*/';
        t+='.yy__2,.yy__xal{color:#000000;background:linear-gradient(to bottom, #FFBB00, #B77700);}';
        t+='.yy__2_inactif{border-style: dashed;background: ' + couleur3hex + ';opacity: 0.5;}';
        t+='/*3 : info bleu*/';
        t+='.yy__3,.yy__xif{color:var(--c_coul_1);background:linear-gradient(to bottom, #2196FF, #0070AA);}';
        t+='.yy__3_inactif{border-style: dashed;background: ' + couleur3hex + ';opacity: 0.5;}';
        t+='/*4 : déverminage rose*/';
        t+='.yy__4,.yy__xdv{color:#FFFFFF;background:linear-gradient(to bottom, #ff3a9e, #5a0d34);}';
        t+='.yy__4_inactif{border-style: dashed;background: ' + couleur3hex + ';opacity: 0.5;}';
        t+='.yy_invisible{visibility:hidden;}';
        t+='.yy_element_actif_donc_masque{visibility:hidden;}';
        /* indice 1 pour une grosse animation temporaire pour le retour OK ou KO après modification */
        let echelle1=4;
        t+='.yy__OK1{color:#7FFF00;background:linear-gradient(to bottom, #7FFF00, #5DBB00);box-shadow:0px 0px 15px lime;  animation: yy_bouge_bouton_ok1 0.25s;  animation-iteration-count: 3;}';
        t+='@keyframes yy_bouge_bouton_ok1{';
        t+='   0% { transform: rotate(0)      translateY(0)     scale(1) }';
        t+='  25% { transform: rotate(90deg)  translateY(15px)  scale(' + (echelle1 / 2) + ') }';
        t+='  50% { transform: rotate(180deg) translateY(-15px) scale(' + (echelle1 / 1) + ') }';
        t+='  75% { transform: rotate(270deg) translateY(15px)  scale(' + (echelle1 / 2) + ') }';
        t+=' 100% { transform: rotate(0)      translateY(0)     scale(1) }';
        t+='}';
        t+='.yy__KO1{color:#FF3030;background:linear-gradient(to bottom, #FF3030, #C01010);box-shadow:0px 0px 15px lime;  animation: yy_bouge_bouton_ko1 0.25s;  animation-iteration-count: 3;}';
        t+='@keyframes yy_bouge_bouton_ko1{';
        t+='   0% { transform: rotate(0)      translateY(0)     scale(1) }';
        t+='  25% { transform: rotate(90deg)  translateY(15px)  scale(' + (echelle1 / 2) + ') }';
        t+='  50% { transform: rotate(180deg) translateY(-15px) scale(' + (echelle1 / 1) + ') }';
        t+='  75% { transform: rotate(270deg) translateY(15px)  scale(' + (echelle1 / 2) + ') }';
        t+=' 100% { transform: rotate(0)      translateY(0)     scale(1) }';
        t+='}';
        /* indice 2 pour une petite animation, par exemple, bouton copier */
        let echelle2=0.1;
        t+='.yy__OK2{color:#7FFF00;background:linear-gradient(to bottom, #7FFF00, #5DBB00);box-shadow:0px 0px 15px lime;  animation: yy_bouge_bouton_ok2 0.15s;  animation-iteration-count: 1;}';
        t+='@keyframes yy_bouge_bouton_ok2{';
        t+='   0% { transform: rotate(0)      scale(1) }';
        t+='  50% { transform: rotate(180deg) scale(' + (echelle2 / 1) + ') }';
        t+=' 100% { transform: rotate(0)      scale(1) }';
        t+='}';
        t+='.yy__KO2{color:#FF3030;background:linear-gradient(to bottom, #FF3030, #C01010);box-shadow:0px 0px 15px lime;  animation: yy_bouge_bouton_ko2 0.15s;  animation-iteration-count: 1;}';
        t+='@keyframes yy_bouge_bouton_ko2{';
        t+='   0% { transform: rotate(0)      scale(1) }';
        t+='  25% { transform: rotate(90deg)  scale(' + (echelle2 / 2) + ') }';
        t+='  50% { transform: rotate(180deg) scale(' + (echelle2 / 1) + ') }';
        t+='  75% { transform: rotate(270deg) scale(' + (echelle2 / 2) + ') }';
        t+=' 100% { transform: rotate(0)      scale(1) }';
        t+='}';
        t+='h1,h2,h3,h4,h5,h6{text-shadow:#ccc 1px 1px 1px;text-align:center;color:red;margin:0 auto;}';
        t+='h1{font-size:1.6em;margin-bottom:0.6em;line-height:1.3em;text-wrap-style:balance;}';
        t+='h2{font-size:1.5em;margin-bottom:0.5em;}';
        t+='h3{font-size:1.4em;margin-bottom:0.4em;}';
        t+='h4{font-size:1.3em;margin-bottom:0.3em;}';
        t+='h5{font-size:1.2em;margin-bottom:0.2em;}';
        t+='h6{font-size:1.1em;margin-bottom:0.1em;}';
        t+='table{margin-left:auto;margin-right:auto;border-collapse: collapse;border: 1px ' + couleur5hex + ' solid;}';
        t+='table td,table th{';
        t+=' border-collapse: collapse;';
        t+=' border: 1px ' + couleur5hex + ' solid;';
        t+='}';
        t+='table tr:hover{box-shadow: inset 0px 0px 5px 4px  var(--c_coul_3);}';
        t+='.yy_input1{';
        t+='    min-width: ' + taille_bouton_carre + 'px;';
        t+='    max-width:' + largeur_max_inp_avec_boutons + 'px;';
        t+='    border-radius: ' + (t_pad_inp + t_input_border) + 'px;';
        t+='    border-width: ' + t_input_border + 'px;';
        t+='    border-color: var(--c_coul_fond8);';
        t+='    border-style: inset;';
        t+='    background-color: ' + couleur8hex + ';';
        t+='    padding:' + t_pad_inp + 'px;';
        t+='    font-family:verdana;';
        t+='    font-size:' + t_police + 'px;';
        t+='    line-height: ' + hauteur_ligne + 'px;';
        t+='    height : ' + hauteur_zone_input + 'px;';
        /* t+='    margin:' + t_marge_hb + 'px ' + t_marge_gd + 'px;'; */
        t+='}';
        t+='input:focus,textarea:focus,select:focus{';
        t+='    outline: none;';
        t+='    border-color: var(--c_coul_fond4);';
        t+='}';
        t+='select{';
        t+='  background: linear-gradient(to bottom, var(--c_coul_fond3) 0% , var(--c_coul_fond4) 100% );';
        t+='  color: ' + couleur1hex + ';';
        t+='  font-size:var(--t_police);';
        t+='}';
        t+='option{';
        t+='  background: var(--c_coul_fond3);';
        t+='  color: ' + couleur1hex + ';';
        t+='  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.4);';
        t+='}';
        t+='.yy_conteneur_txtara{';
        t+='    min-width: calc(min(100vw,100%));';
        t+='    max-width: 100vw;';
        t+='}';
        t+='textarea{';
        t+='    min-width: calc(100% - ' + taille_bouton_carre + 'px);;';
        t+='    max-width: 80%;';
        t+='    font-size:var(--t_police);';
        t+='    border-radius: 5px;';
        t+='    border-width: var(--t_input_border);';
        t+='    border-color: #DAE2E5;';
        t+='    border-style: inset;';
        t+='    background-color: ' + couleur8hex + ';';
        t+='    padding: var(--t_pad_inp);';
        t+='    overflow: scroll;';
        t+='    white-space: pre;';
        t+='    /*hauteur_max_textarea*/';
        t+='    max-height: ' + hauteur_max_textarea + ';';
        t+='    min-height: 2em;';
        t+='    color:' + couleur6hex + ';';
        t+='    line-height:' + (t_police + 2) + 'px;';
        t+='    resize:vertical;';
        t+='    margin-left:' + t_marge_gd + 'px;';
        t+='}';
        t+='textarea:focus{';
        t+='    overscroll-behavior: none;';
        t+='}';
        t+='a:focus{';
        t+='    box-shadow:0px 0px 8px red;';
        t+='    outline: none;';
        t+='}';
        t+='pre{';
        t+='    overflow-x:scroll;';
        t+='    font-family:monospace;';
        t+='}';
        t+='tr>td:last-of-type,tr>th:last-of-type {border-right: ' + (t_border + 1) + 'px ' + couleur5hex + ' solid;}';
        t+='.yy_filtre_liste1{display:flex;flex-wrap:wrap;justify-content:space-evenly;}';
        let border_debug=0;
        let lng_4_btns=4 * hauteur_bouton + 8 * t_marge_gd;
        /* hauteur_lgn_avec_pad_et_bordure */
        let largeur_champ_avec_4_btns=4 * hauteur_bouton + 8 * t_marge_gd + 2 * border_debug;
        let largeur_champ_avec_inp=t_marge_gd + t_input_border + t_pad_inp + largeur_du_m * 6 + t_pad_inp + t_input_border + t_marge_gd + t_marge_gd + hauteur_bouton + t_marge_gd + 2 * border_debug;
        let largeur_libelle=largeur_champ_avec_4_btns;
        if(largeur_champ_avec_4_btns < largeur_champ_avec_inp){
            largeur_libelle=largeur_champ_avec_inp;
        }
        /* console.log( 'largeur_libelle=' + largeur_libelle ); */
        let largeur_max_du_bloc_filtre=largeur_libelle + 2;
        let largeur_min_zone_if=largeur_du_m * 6 + 2 * t_input_border + 2 * t_pad_inp;
        /*  */
        let hauteur_libelle_filtre=t_police + 2 + 2 * border_debug;
        let hauteur_saisie_filtre=0;
        /* 12       + 2 + 2 *     3     + 2 *    2           +   6            + 2 * 3 */
        let h_c_filt1=t_police + 2 * t_pad_inp + 2 * t_input_border + 2 * border_debug;
        /* console.log( 't_police=' + t_police + ' t_pad_inp=' + t_pad_inp + ' t_input_border=' + t_input_border ); */
        /* console.log( t_police + 2 * t_pad_inp + 2 * t_input_border ); */
        let h_c_filt2=hauteur_bouton + 2 * border_debug;
        /* console.log( 'hauteur_bouton=' + hauteur_bouton + ' input h_c_filt1=' + h_c_filt1 + ', bouton h_c_filt2=' + h_c_filt2 + ' t_pad_inp=' + t_pad_inp + ' t_input_border=' + t_input_border ); */
        let yy_diff_filtre1=h_c_filt1 - h_c_filt2 - 1;
        /* console.log( "yy_diff_filtre1=" + yy_diff_filtre1 ); */
        if(h_c_filt1 < h_c_filt2){
            /* console.log( '_________________________ici' ); */
            hauteur_saisie_filtre=h_c_filt2;
        }else{
            hauteur_saisie_filtre=h_c_filt1;
        }
        let hauteur_bloc_filtre=hauteur_libelle_filtre + hauteur_saisie_filtre + 2;
        t+='.yy_diff_filtre1{';
        t+='display:inline-block;';
        t+='padding-top:' + yy_diff_filtre1 + 'px;';
        t+='}';
        t+='.yy__fil_btns1{';
        t+=' display: inline-flex!important;';
        t+=' flex-wrap: wrap;';
        t+=' height:' + hauteur_bouton + 'px;';
        t+=' margin-top: ' + (yy_diff_filtre1 < 0 ? ( 0 ) : ( yy_diff_filtre1 )) + 'px;';
        t+=' width: 100%;';
        t+=' justify-content: space-around;';
        t+='}';
        t+='.yy_fi_inp1{';
        t+=' min-width:' + largeur_min_zone_if + 'px;';
        t+='}';
        t+='.yy_libelle_filtre{';
        t+='  text-align:center;';
        t+='  text-wrap:nowrap;';
        t+='  max-width:' + largeur_libelle + 'px;';
        t+='  overflow:hidden;';
        t+='  text-overflow:ellipsis;';
        t+='  border:' + border_debug + 'px green solid;';
        t+='  padding:0;';
        t+='  margin:0  auto 0 auto';
        t+='}';
        t+='.yy_champ_filtre1{';
        t+=' display:flex;';
        t+=' height:' + hauteur_saisie_filtre + 'px;';
        t+=' border:' + border_debug + 'px blue solid;';
        t+=' padding:0;';
        t+='}';
        t+='.yy_bloc_filtre{';
        t+='  border:1px ' + couleur8hex + ' solid;';
        t+='  padding:0px;';
        t+='  height:' + hauteur_bloc_filtre + 'px;';
        t+='  max-width:' + largeur_max_du_bloc_filtre + 'px;';
        t+='  margin:' + t_marge_hb + 'px 0 0 0;';
        t+='}';
        t+='.yy_bloc_loupe{';
        t+='  border:1px ' + couleur8hex + ' solid;';
        t+='  height:' + (hauteur_bloc_filtre + t_marge_hb) + 'px;';
        t+='  padding-top:' + (parseInt( ((hauteur_bloc_filtre + t_marge_hb) - taille_bouton_carre) / 2 , 10 ) - 1) + 'px;';
        t+='}';
        t+='.yy_edition_champ1{';
        t+='    display: flex;';
        t+='    flex-direction: row;';
        t+='    flex-wrap: wrap;';
        t+='    align-items: stretch;';
        t+='    justify-content: flex-start;';
        t+='    margin-bottom: ' + t_marge_hb + 'px;';
        t+='}';
        t+='.yy_edition_champ2{';
        t+='    display: flex;';
        t+='    flex-direction: row;';
        t+='    flex-wrap:wrap;';
        t+='    align-items: stretch;';
        t+='    justify-content:space-evenly;';
        t+='    margin-bottom: ' + t_marge_hb + 'px;';
        t+='    border: ' + t_border + 'px ' + couleur3hex + ' solid;';
        t+='}';
        if(largeur_disponible_de_l_ecran < this.largeur_ecran_limite){
            /* ecran mobile */
            t+='.yy_edition_libelle1{';
            t+='    border : ' + t_border + 'px ' + couleur3hex + ' solid;';
            t+='    border-bottom : none;';
            t+='    max-width : ' + largeur_disponible_de_l_ecran + 'px;';
            t+='    width : ' + largeur_disponible_de_l_ecran + 'px;';
            t+='    text-align : center;';
            t+='    font-weight: bold;';
            t+='    padding : ' + t_padding + 'px;';
            t+='}';
            t+='.yy_edition_valeur1{';
            t+='    border : ' + t_border + 'px ' + couleur3hex + ' solid;';
            t+='    border-top : none;';
            t+='    max-width : ' + largeur_disponible_de_l_ecran + 'px;';
            t+='    width : ' + largeur_disponible_de_l_ecran + 'px;';
            /* t+='    padding : ' + t_padding + 'px;'; */
            t+='    margin-bottom : ' + (t_marge_hb + hauteur_bouton) + 'px;';
            t+='}';
        }else{
            /* écran large */
            t+='.yy_edition_libelle1 {';
            t+='    border: ' + t_border + 'px ' + couleur3hex + ' solid;';
            t+='    width: ' + largeur_zone_gauche_edition + 'px;';
            t+='    text-align: center;';
            t+='    font-weight: bold;';
            t+='    padding : ' + t_padding + 'px;';
            t+='    display : table;';
            t+='    overflow-wrap : anywhere;';
            t+='}';
            t+='.yy_edition_libelle1>div{display:table-cell;vertical-align:middle;}';
            t+='.yy_edition_valeur1 {';
            t+='    border : ' + t_border + 'px ' + couleur3hex + ' solid;';
            /* t+='    padding : ' + t_padding + 'px;'; */
            /* console.log( '===============fixe  ' + largeur_disponible_de_l_ecran + ' ' + largeur_zone_gauche_edition ); */
            t+='    width : ' + (Math.min( largeur_disponible_de_l_ecran , largeir_max ) - largeur_zone_gauche_edition) + 'px;';
            t+='}';
        }
        t+='.yy_btn_en_ligne1{';
        t+='    display : inline-flex;';
        t+='    transform : translate(0px,' + t_padding + 'px);';
        t+='}';
        t+='.yy_navigation_liste {';
        t+='    display: flex;';
        t+='    flex-wrap: wrap;';
        t+='    justify-content: space-evenly;';
        t+='    align-items: center;';
        t+='}';
        t+='#vv_ecran_liste_boutons_avant{';
        t+='   display:inline-flex;';
        t+='}';
        t+='.yy_suivant_precedent_actif{';
        t+='    min-width: ' + hauteur_lgn_avec_pad_et_bordure + 'px;';
        t+='    text-align: center;';
        t+='    border-width: ' + t_border + 'px;';
        t+='    border-style: outset;';
        t+='    border-color: #E0E0F0;';
        t+='    padding: var(--t_padding);';
        t+='    margin: var(--t_marge_hb_plus) var(--t_marge_gd_plus);';
        t+='    touch-action: none;';
        t+='    user-select: none;';
        t+='    line-height: var(--h_ligne_bouton);';
        t+='    color: ' + couleur1hex + ';';
        t+='    background-image: linear-gradient(to bottom, var(--c_coul_fond3) 0% , var(--c_coul_fond4) 100%);';
        t+='}';
        t+='.yy_suivant_precedent_inactif{';
        t+='    min-width: ' + hauteur_lgn_avec_pad_et_bordure + 'px;';
        t+='    text-align: center;';
        t+='    border-width: ' + t_border + 'px;';
        t+='    border-style: solid;';
        t+='    border-color: #E0E0F0;';
        t+='    padding: var(--t_padding);';
        t+='    margin: var(--t_marge_hb_plus) var(--t_marge_gd_plus);';
        t+='    touch-action: none;';
        t+='    user-select: none;';
        t+='    line-height: var(--h_ligne_bouton);';
        t+='    color: #999999;';
        t+='    background: aliceblue;';
        t+='}';
        t+='div#vv_ecran_liste_boutons_avant>div{';
        t+='  margin-left: var(--t_marge_gd_plus);';
        t+='}';
        t+='.vv_iframe_sous_fenetre1{';
        t+='    width: 100%;';
        t+='    min-height: 75vh;';
        t+='    border: 0;';
        t+='}';
        /*  */
        t+='#vv_sous_fenetre1 {';
        t+='    max-width: ' + parseInt( t_fenetre * 0.85 , 10 ) + 'px;';
        t+='    min-height: 80vh;';
        t+='    max-height: 80vh;';
        t+='    border: ' + t_border + 'px var(--c_coul_4) solid;';
        t+='    border-radius: 9px;';
        t+='    box-shadow: #000 0px 0px 5px;';
        t+='    background: linear-gradient(to bottom, ' + couleur1hex + ' 0%, var(--c_coul_fond2) 100%);';
        t+='    opacity: 0.85;';
        t+='    overscroll-behavior-y: none;';
        t+='    margin: auto;';
        t+='}';
        t+='#vv_sous_sous_fenetre_de_liste2{';
        t+='    max-width: ' + parseInt( t_fenetre * 0.85 , 10 ) + 'px;';
        t+='    min-height: 85vh;';
        t+='    border: ' + t_border + 'px var(--c_coul_4) solid;';
        t+='    border-radius: 9px;';
        t+='    box-shadow: #000 0px 0px 5px;';
        t+='    background: linear-gradient(to bottom, ' + couleur1hex + ' 0%, var(--c_coul_fond2) 100%);';
        t+='    opacity: 0.85;';
        t+='    overscroll-behavior-y: none;';
        t+='}';
        t+='.backdrop_transparent::backdrop {';
        t+='    background-color: rgba(0, 0, 0, 0.0);';
        t+='}';
        t+='dialog::backdrop {';
        t+='    background-color: rgba(0, 0, 0, 0.5);';
        t+='}';
        t+='.yy_conteneur_table{';
        t+='    min-width: 98%;';
        t+='    max-width: 98%;';
        t+='    margin-right: 1%;';
        t+='    margin-left: 1%;';
        t+='    overflow-x: scroll;';
        t+='}';
        t+='.yy_ouinon {';
        t+='    appearance: none; ';
        t+='    width: ' + (hauteur_ligne * 2) + 'px;';
        t+='    height: ' + hauteur_ligne + 'px;';
        t+='    cursor: pointer;';
        t+='    overflow: hidden;';
        t+='    border-radius: 5px;';
        t+='    border: 1px inset white;';
        t+='    background: red;';
        t+='    transform: translate(0px, 0px);';
        t+='}';
        if(navigator.userAgent.toLowerCase().indexOf( 'firefox' ) >= 0){
            t+='.yy_ouinon::-moz-range-thumb {';
            t+='    height: ' + hauteur_ligne + '18px;';
            t+='    width: ' + hauteur_ligne + 'px;';
        }else{
            t+='.yy_ouinon::-webkit-slider-thumb {';
            t+='    height: ' + hauteur_ligne + 'px;';
            t+='    width: ' + hauteur_ligne + 'px;';
        }
        t+='    appearance: none; ';
        t+='    background-color: var(--c_coul_4);';
        t+='    border-radius: 3px;';
        t+='    border: 2px outset white;';
        t+='    box-shadow: -30rem 0 0 30rem #12ed12;';
        /* equvalent lime */
        t+='}';
        t+='.yy_filtre_oui_non[value=""]{background:hotpink;border: 3px hotpink solid;}';
        t+='.yy_filtre_oui_non[value="0"]{background:red;border: 3px red solid;}';
        t+='.yy_filtre_oui_non[value="1"]{background:lime;border: 3px lime solid;}';
        t+='.yy_w100{width:100%;}';
        t+='.yy_jcl{justify-content:left;}';
        t+='div[data-libelle_noeud_menu1]{';
        t+=' color: ' + couleur6hex + ';';
        t+=' display: flex;';
        t+=' background: var(--c_coul_fond4);';
        t+=' color: ' + couleur1hex + ';';
        t+=' margin-top:' + t_marge_hb + 'px;';
        t+=' border-top:  ' + t_border + 'px var(--c_coul_4) solid;';
        t+=' border-bottom:  ' + t_border + 'px var(--c_coul_4) solid;';
        t+=' min-height: ' + hauteur_lgn_avec_pad_et_bordure + 'px;';
        t+=' line-height: ' + t_police + 'px;';
        t+=' padding-top:' + t_padding + 'px;';
        t+=' padding-bottom:' + (t_padding + 2) + 'px;';
        t+=' padding-left:' + t_padding + 'px;';
        t+=' padding-right:' + t_padding + 'px;';
        t+='}';
        t+='div[data-libelle_noeud_menu1="0"]{';
        t+='    align-items: center;';
        t+='}';
        t+='.yy_col_act_td1{';
        t+='   display:inline-flex;';
        /* t+='   text-wrap-mode:nowrap;'; */
        t+='   padding:' + t_padding + 'px;';
        t+='}';
        t+='.yy_conteneur_table>table{';
        t+='    border: 1px ' + couleur5hex + ' solid;';
        t+='    border-collapse: collapse;';
        t+='}';
        t+='.yy_texte_clair_fond_fonce{';
        t+='    color: ' + couleur1hex + ';';
        t+='}';
        t+='.yy_btn_retour_liste{';
        t+='    opacity: 0.7;';
        t+='    text-shadow: none;';
        t+='    font-weight: 100;';
        t+='    position: fixed;';
        t+='    margin-left:-1.6em;';
        t+='}';
        t+='.yy__bdp1{min-height:' + hauteur_lgn_avec_pad_et_bord_et_marge + 'px;}';
        let afficher_les_boutons_d_edition=parseInt( this.stockage_local.aspect['--afficher_les_boutons_d_edition']['valeur'] , 10 );
        if(afficher_les_boutons_d_edition === 0){
            t+='.yy__lst_btns1{display:none;}';
        }else{
            t+='.yy__lst_btns1{';
            t+='    display : inline-flex;';
            t+='    vertical-align : top;';
            /* t+='    height : ' + (hauteur_bouton + 2 * t_marge_hb) + 'px;'; */
            t+='    flex-wrap : wrap;';
            t+='    opacity:0.7;';
            t+='}';
        }
        if(afficher_les_boutons_d_edition === 0){
            t+='.yy__elt_sl1{display:none;}';
        }else{
            t+='.yy__elt_sl1{';
            t+='display: inline-block;';
            t+='margin: auto;';
            t+='padding: ' + t_padding + 'px;';
            t+='}';
        }
        if(afficher_les_boutons_d_edition === 0){
            t+='.yy__aff_be1{';
            t+='    display:none!important;';
            t+='}';
        }
        t+='.yy_contient_description{';
        t+='display:inline-block;';
        t+='width:100%;';
        t+='}';
        t+='.yy_lien1{';
        t+='display:inline-flex;';
        t+='}';
        t+='.yy_dt1{min-width:' + Math.ceil( larg_de_num * 10 ) + 'px;}';
        t+='input[type="range"]{color:' + couleur8hex + ';outline:auto;}';
        t+='input[type="range"]:focus{background:red;color:red;cursor:pointer;outline:auto;}';
        t+='button{font-size:' + t_police + 'px;vertical-align:top;}';
        t+='button:focus{box-shadow: inset 0px 0px 5px 4px red;outline:auto!important;}';
        t+='textarea[data-editeur1="rev"],textarea[data-editeur1="source_editeur1"]{font-family:monospace;}';
        t+='details{cursor:pointer;';
        t+='  interpolate-size: allow-keywords;';
        t+='  &::details-content {';
        t+='    transition:';
        t+='      block-size 0.15s,';
        t+='      content-visibility 1s allow-discrete;';
        t+='    overflow: hidden;';
        t+='    block-size: 0;     /* Or also:  height:0; */';
        t+='  }';
        t+='  ';
        t+='  &[open]::details-content {';
        t+='    block-size: auto;  /* Or also:  height:auto; */';
        t+='  }';
        t+='}        ';
        t+='#vv_calendrier td{';
        t+='  min-width:' + ((largeur_du_m + t_border) * 2) + 'px;';
        t+='  height:' + ((largeur_du_m + t_border) * 2) + 'px;';
        t+='  text-align:center;';
        t+='  border-width:' + t_border + 'px;';
        t+='  border-style:outset;';
        t+='  border-color:white;';
        t+='}';
        document.getElementById( 'vv_style1' ).innerText=t;
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #init1( mat , d , __xva_param ){
        this.reference_stockage_local={
             /* les valeurs des paramètres modifiables par les utilisateurs #init_css  #stockage_local.modif_util */
            "aspect" : {
                "--t_police" : {
                    "min" : 12 ,
                    "max" : 24 ,
                    "valeur" : 16 ,
                    "dimension" : 'px' ,
                    "valeurs" : [
                        /* tbel */
                        12,14,16,18,20,22,24] ,
                    "step" : 2 ,
                    "defaut" : 16 ,
                    "libelle0" : 'police' ,
                    "nom_du_style" : 'fontSize'
                } ,
                "--t_padding" : {
                    "min" : 1 ,
                    "max" : 10 ,
                    "valeur" : 1 ,
                    "dimension" : 'px' ,
                    "valeurs" : [
                        /* tbel */
                        0,1,2,3,4,5,6,8,9,10                ] ,
                    "step" : 1 ,
                    "defaut" : 1 ,
                    "libelle0" : 'espaces boutons' ,
                    "nom_du_style" : 'padding'
                } ,
                "--t_border" : {
                    "min" : 1 ,
                    "max" : 4 ,
                    "valeur" : 1 ,
                    "dimension" : 'px' ,
                    "valeurs" : [1,2,3,4] ,
                    "step" : 1 ,
                    "defaut" : 1 ,
                    "libelle0" : 'bordures' ,
                    "nom_du_style" : 'borderWidth'
                } ,
                "--t_pad_inp" : {
                    "min" : 3 ,
                    "max" : 6 ,
                    "valeur" : 1 ,
                    "dimension" : 'px' ,
                    "valeurs" : [3,4,5,6] ,
                    "step" : 1 ,
                    "defaut" : 3 ,
                    "libelle0" : 'espaces zones saisies' ,
                    "nom_du_style" : 'padding'
                } ,
                "--t_input_border" : {
                    "min" : 2 ,
                    "max" : 4 ,
                    "valeur" : 2 ,
                    "dimension" : 'px' ,
                    "valeurs" : [2,3,4,5,6] ,
                    "step" : 1 ,
                    "defaut" : 2 ,
                    "libelle0" : 'bordures des saisies' ,
                    "nom_du_style" : 'borderWidth'
                } ,
                "--t_marge_gd" : {
                    "min" : 0 ,
                    "max" : 20 ,
                    "valeur" : 0 ,
                    "dimension" : 'px' ,
                    "valeurs" : [
                        /* tbel */
                        0,2,4,6,8,10,12,14,16,18                ,20] ,
                    "step" : 1 ,
                    "defaut" : 0 ,
                    "libelle0" : 'marges g/d' ,
                    "nom_du_style" : 'marginLeft'
                } ,
                "--t_marge_hb" : {
                    "min" : 0 ,
                    "max" : 20 ,
                    "valeur" : 0 ,
                    "dimension" : 'px' ,
                    "valeurs" : [
                        /* tbel */
                        0,2,4,6,8,10,12,14,16,18                ,20] ,
                    "step" : 2 ,
                    "defaut" : 0 ,
                    "libelle0" : 'marges haut/bas' ,
                    "nom_du_style" : 'marginTop'
                } ,
                "--t_rayon_b" : {
                    "min" : 2 ,
                    "max" : 6 ,
                    "valeur" : 2 ,
                    "dimension" : 'px' ,
                    "valeurs" : [2,3,4,5,6] ,
                    "step" : 1 ,
                    "defaut" : 2 ,
                    "libelle0" : 'rayons des boutons' ,
                    "nom_du_style" : 'borderRadius'
                } ,
                "--t_fenetre" : {
                    "min" : 800 ,
                    "max" : 1400 ,
                    "valeur" : 800 ,
                    "dimension" : 'px' ,
                    "valeurs" : [800,1000,1200,1400] ,
                    "step" : 200 ,
                    "defaut" : 800 ,
                    "libelle0" : 'fenêtre' ,
                    "nom_du_style" : ''
                } ,
                "--fond_est_gris" : {
                    "min" : 0 ,
                    "max" : 1 ,
                    "valeur" : 1 ,
                    "dimension" : '' ,
                    "valeurs" : [0,1] ,
                    "step" : 1 ,
                    "defaut" : 1 ,
                    "libelle0" : 'fond gris' ,
                    "nom_du_style" : ''
                } ,
                "--c_couleur1" : {
                    "min" : 0 ,
                    "max" : 360 ,
                    "valeur" : 0 ,
                    "dimension" : 'deg' ,
                    "valeurs" : [
                        /* tbel */
                        0,20,40,60,80,100,120,140,160,180                ,200,220,240,260,280,300,320,340,360] ,
                    "step" : 20 ,
                    "defaut" : 210 ,
                    "libelle0" : 'couleur' ,
                    "nom_du_style" : '' ,
                    "style_interface" : 'min-width: calc(min(60vw, 190px));'
                } ,
                "--supprimer_les_messages_affiches_lors_d_un_envoi_de_colis" : {
                    "min" : 0 ,
                    "max" : 1 ,
                    "valeur" : 1 ,
                    "dimension" : '' ,
                    "valeurs" : [0,1] ,
                    "step" : 1 ,
                    "defaut" : 1 ,
                    "libelle0" : 'vide les messages automatique' ,
                    "nom_du_style" : ''
                } ,
                "--afficher_les_boutons_d_edition" : {
                    "min" : 0 ,
                    "max" : 1 ,
                    "valeur" : 0 ,
                    "dimension" : '' ,
                    "valeurs" : [0,1] ,
                    "step" : 1 ,
                    "defaut" : 1 ,
                    "libelle0" : 'boutons d\'édition des zones texte' ,
                    "nom_du_style" : ''
                }
            } ,
            "parametres" : {
                "__deverminage" : {
                    "min" : 0 ,
                    "max" : 2 ,
                    "valeur" : 0 ,
                    "dimension" : '' ,
                    "valeurs" : [0,1,2] ,
                    "step" : 1 ,
                    "defaut" : 0 ,
                    "libelle0" : '🐞 déverminage 🐞' ,
                    "nom_du_style" : ''
                } ,
                "--bidon" : {
                    "min" : 0 ,
                    "max" : 100 ,
                    "valeur" : 0 ,
                    "dimension" : '' ,
                    "valeurs" : [
                        /* tbel */
                        0,10,20,30,40,50,60,70,80,90                ,100] ,
                    "step" : 10 ,
                    "defaut" : 0 ,
                    "libelle0" : 'données sur la page d\'accueil' ,
                    "nom_du_style" : ''
                }
            } ,
            "zones_sauvegardées" : {}
        };
        let largeur_reelle_de_l_ecran=window.innerWidth;
        if(largeur_reelle_de_l_ecran < this.largeur_ecran_limite){
            this.reference_stockage_local.aspect['--t_padding'].valeur=4;
            this.reference_stockage_local.aspect['--t_rayon_b'].valeur=4;
        }
        /*
          initialisation du lsto qui conditionne le css
        */
        this.stockage_local['aspect']={};
        this.stockage_local['parametres']={};
        this.stockage_local['zones_sauvegardées']={};
        for(let i in this.reference_stockage_local.aspect){
            this.stockage_local['aspect'][i]={"valeur" : this.reference_stockage_local.aspect[i].valeur ,"dimension" : this.reference_stockage_local.aspect[i].dimension};
        }
        for(let i in this.reference_stockage_local.parametres){
            this.stockage_local['parametres'][i]={"valeur" : this.reference_stockage_local.parametres[i].valeur ,"dimension" : this.reference_stockage_local.parametres[i].dimension};
        }
        let href=window.location.href;
        let hash=window.location.hash;
        this.cle_lst0=href.replace( hash , '' );
        this.cle_lst0=this.cle_lst0.substr( this.cle_lst0.indexOf( '/' ) );
        this.cle_lst0=this.cle_lst0.replace( '//' + window.location.host + '/' , window.location.host + '/' ).replace( /\//g , '_' );
        let lsto=localStorage.getItem( this.cle_lst0 );
        if(lsto !== null){
            try{
                let jlsto=JSON.parse( lsto );
                for(let i in jlsto.aspect){
                    if(this.stockage_local['aspect'].hasOwnProperty( i )){
                        if(jlsto['aspect'][i].hasOwnProperty( 'valeur' ) && jlsto['aspect'][i].hasOwnProperty( 'dimension' )){
                            this.stockage_local['aspect'][i]=jlsto.aspect[i];
                        }
                    }
                }
                for(let i in jlsto.parametres){
                    if(this.stockage_local['parametres'].hasOwnProperty( i )){
                        if(jlsto['parametres'][i].hasOwnProperty( 'valeur' ) && jlsto['parametres'][i].hasOwnProperty( 'dimension' )){
                            this.stockage_local['parametres'][i]=jlsto.parametres[i];
                        }
                    }
                }
                for(let i in jlsto['zones_sauvegardées']){
                    this.stockage_local['zones_sauvegardées'][i]=jlsto['zones_sauvegardées'][i];
                }
            }catch{
                /* si il y a une erreur on considère que c'est un nouvel accès */
            }
        }else{
            /* nouvel accès */
        }
        this.__deverminage=this.stockage_local['parametres']['__deverminage'].valeur;
    }
    /*
      =============================================================================================================
    */
    #html_initial(){
        let t='';
        let les_svg={
            "poubelle" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><g transform="translate(0 5)   "><path d=" m -40 -35 c 0 -15 80 -15 80 0 c 0 15 -80 15 -80 0 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:black;fill:lime;stroke-width:4;"></path><path d=" M -9 -33 C -9 -47 9 -46 9 -33 " stroke="rgb(0, 0, 0)" stroke-width="5" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:5;"></path><path d=" m -40 -35 c 0 15 80 15 80 0 l 0 11 c 0 3 -5 5 -8 6 l 0 46 c 0 12 -64 12 -64 0 l 0 -46 c -3 -1 -8 -3 -8 -6 l 0 -11 " stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:black;fill:lime;stroke-width:4;"></path><path d="M -32 -18 C -18 -12 18 -12 32 -18 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:black;fill:transparent;stroke-width:4;"></path><path d="M -20 -14 L -20 35 " stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d="M 0 -13 L 0 36 " stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d="M 20 -14 L 20 35 " stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path></g>' ,
            "dupliquer" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><g transform="   "><path d="M -15 -40 L -40 -40 L -40 20 L 20 20 L 20 -40 L -15 -40 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="   " style="stroke:black;fill:white;stroke-width:6;"></path><path d="M 5 -20 L -20 -20 L -20 40 L 40 40 L 40 -20 L 5 -20 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:white;stroke-width:6;"></path></g>' ,
            "agrandir" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><path d=" M -19 -30 L 7 -26 C 10 -25 12 -23 14 -21  L 40 31 L 12 44 L 3 27 C 1 29 -2 27 -6 22 L -32 25 C -40 25 -44 12 -33 12 L -15 9 L -6 8 c 10 -3 12 -16 -3 -21 L -38 -21 C -46 -23 -45 -34 -36 -33 L -19 -30" stroke="rgb(0, 0, 0)" stroke-width="8" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:gold;stroke-width:6;"></path>' ,
            "retrecir" : '<path d="M -20 -32 L 11 -32 C 13 -32 17 -30 18 -26 L 46 31 L 17 46 L 7 26 C 5 28 1 26 -1 24 L -25 7 L -32 7 C -46 7 -46 -8 -37 -7 L -20 -8 L -7 0 A 6 5 8 1 0 -2 -16 L -18 -16 L -37 -7 C -44 -5 -50 -16 -43 -20 L -20 -32 " stroke="rgb(0, 0, 0)" stroke-width="8" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:gold;stroke-width:5;"></path><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect>' ,
            "scotcher" : '<g transform=""><path d=" M -50 -50 C -14 -50 15 -50 50 -50 v 100 h -100 v -100" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:0.1;fill-opacity:0.5;"></path><path stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d=" M 18 13 C 47 16 47 32 42 39 C 36 46 -2 48 -14 37 C -25 27 1 29 24 33 C 17 26 22 24 12 19" style="stroke:fuchsia;fill:gold;stroke-width:5;fill-opacity:1;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d=" M -47 -22 C -40 -30 -30 -40 -23 -47 C -20 -40 -8 -24 15 -3 C 17 -1 16 2 14 4 C 16 6 18 8 20 10 C 18 13 13 17 10 20 C 8 18 7 17 5 15 C 3 17 -1 15 -3 14 C -25 -11 -39 -20 -47 -22" style="stroke:rgb(0, 0, 0);fill:fuchsia;stroke-width:4;"></path></g>' ,
            "copier_la_selection" : '<path stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d="M -50 -50 H 50 v 100 h -100 v -100 " style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></path><g transform="translate(2 -2)   "><path d=" M -32 -35 C -26 -35 -19 -35 -12 -35 C -12 -46 8 -46 9 -35 C 15 -35 22 -35 29 -35 C 32 -35 34 -32 34 -29 V 39 C 34 42 32 45 29 45 H -32 C -35 45 -37 42 -37 39 V -29 C -37 -32 -35 -35 -32 -35" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:white;stroke-width:6;"></path><rect x="-26" y="-25" width="48" height="11" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><rect x="-26" y="-7" width="48" height="11" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><rect x="-26" y="11" width="23" height="10" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><line x1="-23" y1="-20" x2="18" y2="-20" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line><line x1="-23" y1="-2" x2="18" y2="-2" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line><line x1="-23" y1="16" x2="18" y2="16" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line><line x1="-23" y1="33" x2="18" y2="33" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line></g>' ,
            "copier_tout" : '<g><path d="M -50 -50 H 50 v 100 h -100 v -100 " stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></path><g transform="translate(2 -2)   "><path d=" M -32 -35 C -26 -35 -19 -35 -12 -35 C -12 -46 8 -46 9 -35 C 15 -35 22 -35 29 -35 C 32 -35 34 -32 34 -29 V 39 C 34 42 32 45 29 45 H -32 C -35 45 -37 42 -37 39 V -29 C -37 -32 -35 -35 -32 -35" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:white;stroke-width:6;"></path><rect x="-26" y="-25" width="48" height="11" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><rect x="-26" y="-7" width="48" height="11" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><rect x="-26" y="11" width="48" height="10" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><rect x="-26" y="28" width="48" height="10" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:fuchsia;fill:fuchsia;stroke-width:4;"></rect><line x1="-23" y1="-20" x2="18" y2="-20" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line><line x1="-23" y1="-2" x2="18" y2="-2" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line><line x1="-23" y1="16" x2="18" y2="16" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line><line x1="-23" y1="33" x2="18" y2="33" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:aqua;fill:transparent;stroke-width:6;"></line></g></g>' ,
            "ensemble_vide" : '<path d="M -50 -50 h 100 v 100 h -100 v -100 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:gold;stroke-width:0.1;fill-opacity:0.3;"></path><g transform="translate(0 2)   "><circle cx="0" cy="0" r="40" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:10;"></circle><path d=" M -40 40 l 80 -80 " stroke="rgb(0, 0, 0)" stroke-width="10" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="   "></path></g>' ,
            "dossier" : '<path d="M -50 -50 h 100 v 100 h -100 v -100 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;fill-opacity:0.3;"></path><g transform="translate(0 2)   "></g><path d=" M -42 -18 L -42 36 L 25 36 L 41 -7  L 26 -7 L 26 -18 L -42 -18" stroke="rgb(0, 0, 0)" stroke-width="10" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:gold;stroke-width:6;"></path><path stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="square" d=" M -38 -15 C -38 -22 -35 -24 -32 -24 L -21 -24 C -19 -24 -16 -22 -16 -15 " style="stroke:rgb(0, 0, 0);fill:red;stroke-width:1;"></path><path d=" M -39 33 L 23 33 L 37 -4  L -24 -4 L -39 33" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:khaki;stroke-width:0.1;"></path><path d=" M 28 -7 H -23 l -17 40 " stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:6;"></path>' ,
            "editer" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><path d=" M -40 40 L -34 14 L -15 35  L -40 40 M -28 8 L 10 -30 L 30 -10 L -9 29 L -28 8 M 15 -35 L 20 -40 C 25 -45 45 -25 40 -20 L 35 -15 L 15 -35" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:gold;stroke-width:6;"></path>' ,
            "disquette" : '<g transform="translate(-50 -50)   "><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d=" M 8 8 L 78 8 L 93 23  L 93 92 L 8 92 L 8 8" style="stroke:rgb(0, 0, 0);fill:gray;stroke-width:6;fill-opacity:1;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 20 13 L 20 16 " style="stroke:#424242;fill:dimgray;stroke-width:7;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 34 13 L 34 33 l 38 0 l 0 -20 l -38 0 " style="stroke:gainsboro;fill:gainsboro;stroke-width:5;stroke-opacity:1;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 22 44 L 22 87 l 56 0 l 0 -43 l -56 0 " style="stroke:gainsboro;fill:gainsboro;stroke-width:5;stroke-opacity:1;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 65 17L 65 29" style="stroke:#424242;fill:dimgray;stroke-width:8;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 86 85L 86 85" style="stroke:lightgrey;fill:lightgrey;stroke-width:5;stroke-opacity:1;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 24 85L 76 85" style="stroke:red;fill:lightgrey;stroke-width:9;stroke-opacity:1;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 29 50 L 72 50 " style="stroke:#424242;fill:dimgray;stroke-width:6;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 29 61 L 72 61 " style="stroke:#424242;fill:dimgray;stroke-width:6;"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="miter" stroke-linecap="square" d="M 29 72 L 72 72 " style="stroke:#424242;fill:dimgray;stroke-width:6;"></path></g><path d=" M -50 -50 L 50 -50 l 0 100 l -100 0 l 0 -100 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></path>' ,
            "bdd" : '<path d=" M -50 -50 L 50 -50 l 0 100 l -100 0 l 0 -100 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:0.1;fill-opacity:0.5;"></path><rect x="-45" y="-43" width="33" height="53" stroke="rgb(0, 0, 0)" stroke-width="9" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:white;stroke-width:6;"></rect><path d=" M -38 -33 l 19 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:transparent;stroke-width:6;"></path><path d=" M -38 -21 l 19 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d=" M -38 -9 l 19 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d=" M -38 3 C -38 3 -17 3 -19 3 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><rect x="9" y="-27" width="36" height="68" stroke="rgb(0, 0, 0)" stroke-width="9" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:yellow;stroke-width:6;"></rect><path d=" M 16 -17  l 22 0" stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:transparent;stroke-width:6;"></path><path d=" M 16 -5 l 22 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d=" M -12 -33 C 0 -33 -4 -5 8 -5 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:darkred;fill:white;stroke-width:6;"></path><path d="M 16 7 l 22 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d="M 16 19 l 22 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d="M 16 31 l 22 0 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path>' ,
            "croix_carre" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><path d=" M -47 47 L 47 -47 M -47 -47 L 47 47 m -94 -94 l 94 0 l 0 94 l -94 0 l 0 -94 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:6;"></path>' ,
            "cle" : '<g transform=""><path d=" M -7 7 A 24 25 48 1 1 7 -7 L 39 24 L 39 39 L 23 39 L 23 31 L 15 31 L 15 23 L 7 23 L 7 15 L 1 15 L -7 7 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:gold;stroke-width:4;"></path><circle cx="-21" cy="-21" r="6" stroke="rgb(0, 0, 0)" stroke-width="4" fill="transparent" style="stroke:red;fill:black;stroke-width:4;"></circle></g><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect>' ,
            "maison" : '<g transform="translate(0 -0.125)   "><path d=" M -47 -3 L -1 -49 L 45 -3 V 5 H 39 V 48 H -41 V 5 H -47 V -3" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:0.01;"></path><path d="M -29 45 H -41 c 0 -4 2 -8 4 -4 " stroke="rgb(0, 0, 0)" stroke-width="5" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:lawngreen;fill:transparent;stroke-width:7;"></path><rect x="-23" y="-7" width="14" height="14" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:deepskyblue;stroke-width:1;"></rect><rect x="5" y="-7" width="14" height="14" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:deepskyblue;stroke-width:1;"></rect><rect x="5" y="21" width="14" height="14" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:deepskyblue;stroke-width:1;"></rect><rect x="-23" y="16" width="14" height="32" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:red;stroke-width:1;"></rect><path d=" M -41 -1 l 40 -40 l 40 40" stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:transparent;stroke-width:12;"></path><path d="M 1 46 H 41 c 0 -4 -2 -8 -4 -4 " stroke="rgb(0, 0, 0)" stroke-width="5" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:lawngreen;fill:transparent;stroke-width:6;"></path></g><rect x="-50.2" y="-50.1" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect>' ,
            "message" : '<g transform=""><path stroke="rgb(0, 0, 0)" stroke-linejoin="miter" stroke-linecap="square" d=" M -35 -32 H 34 C 38 -32 41 -30 41 -26 V 14 C 41 18 38 21 34 21 H -14 L -30 38 V 21 H -35 C -39 21 -41 18 -41 14 V -26 C -41 -30 -39 -32 -35 -32" style="stroke:red;fill:white;stroke-width:3;"></path><circle cx="19" cy="-5" r="4" stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" style="stroke:red;fill:red;stroke-width:3;"></circle><circle cx="0" cy="-5" r="4" stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" style="stroke:red;fill:red;stroke-width:3;"></circle><circle cx="-19" cy="-5" r="4" stroke="rgb(0, 0, 0)" stroke-width="3" fill="transparent" style="stroke:red;fill:red;stroke-width:3;"></circle></g><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round"></rect>' ,
            "apparences_et_aides" : '<g transform=""><path d=" M 45.5 0.5 C 42.6809 1.342 36.3994 3.1903 36.3994 3.1903 C 36.3994 3.1903 35.5974 8.5108 35.5974 8.5108 C 35.5974 8.5108 43.5008 13.764 43.5008 13.764 C 43.5008 13.764 41.0437 20.0248 41.0437 20.0248 C 41.0437 20.0248 31.6769 18.5 31.6769 18.5 C 31.6769 18.5 28.646 22.9456 28.646 22.9456 C 28.646 22.9456 33.4873 31.1078 33.4873 31.1078 C 33.4873 31.1078 28.5571 35.6824 28.5571 35.6824 C 28.5571 35.6824 20.7795 30.2446 20.7795 30.2446 C 20.7795 30.2446 16.1199 32.9349 16.1199 32.9349 L 15.2929 23.152 A 27.0834 27.1852 0 1 0 -10.8375 24.9759 L -10.1106 34.9005 C -11.2293 34.4537 -15.1198 32.9349 -15.1198 32.9349 C -15.1198 32.9349 -22 39.4712 -22 39.4712 C -22 39.4712 -27.557 35.6824 -27.557 35.6824 C -27.557 35.6824 -23.9862 26.8899 -23.9862 26.8899 C -23.9862 26.8899 -27.6459 22.9456 -27.6459 22.9456 C -27.6459 22.9456 -36.6808 25.8494 -36.6808 25.8494 C -36.6808 25.8494 -40.0436 20.0248 -40.0436 20.0248 C -40.0436 20.0248 -33.0114 13.6523 -33.0114 13.6523 C -33.0114 13.6523 -34.5974 8.5108 -34.5974 8.5108 C -34.5974 8.5108 -43.9973 7.2069 -43.9973 7.2069 C -43.9973 7.2069 -44.5 0.5 -44.5 0.5 C -44.5 0.5 -35.3994 -2.1903 -35.3994 -2.1903 C -35.3994 -2.1903 -34.5974 -7.5107 -34.5974 -7.5107 C -34.5974 -7.5107 -42.5007 -12.7639 -42.5007 -12.7639 C -42.5007 -12.7639 -40.0436 -19.0248 -40.0436 -19.0248 C -40.0436 -19.0248 -30.6769 -17.5 -30.6769 -17.5 C -30.6769 -17.5 -27.6459 -21.9456 -27.6459 -21.9456 C -27.6459 -21.9456 -32.4873 -30.1078 -32.4873 -30.1078 C -32.4873 -30.1078 -27.557 -34.6824 -27.557 -34.6824 C -27.557 -34.6824 -19.7795 -29.2446 -19.7795 -29.2446 C -19.7795 -29.2446 -15.1198 -31.9348 -15.1198 -31.9348 C -15.1198 -31.9348 -15.9403 -41.3893 -15.9403 -41.3893 C -15.9403 -41.3893 -9.5134 -43.3718 -9.5134 -43.3718 C -9.5134 -43.3718 -4.8655 -35.0979 -4.8655 -35.0979 C -4.8655 -35.0979 0.5 -35.5 0.5 -35.5 C 0.5 -35.5 3.8629 -44.3742 3.8629 -44.3742 C 3.8629 -44.3742 10.5135 -43.3718 10.5135 -43.3718 C 10.5135 -43.3718 11.1112 -33.9006 11.1112 -33.9006 C 11.1112 -33.9006 16.1199 -31.9348 16.1199 -31.9348 C 16.1199 -31.9348 23 -38.4712 23 -38.4712 C 23 -38.4712 28.5571 -34.6824 28.5571 -34.6824 C 28.5571 -34.6824 24.9862 -25.8898 24.9862 -25.8898 C 24.9862 -25.8898 28.646 -21.9456 28.646 -21.9456 C 28.646 -21.9456 37.6808 -24.8494 37.6808 -24.8494 C 37.6808 -24.8494 41.0437 -19.0248 41.0437 -19.0248 C 41.0437 -19.0248 34.0115 -12.6522 34.0115 -12.6522 C 34.0115 -12.6522 35.5974 -7.5107 35.5974 -7.5107 C 35.5974 -7.5107 44.9974 -6.2069 44.9974 -6.2069 C 44.9974 -6.2069 45.3492 -3.9389 45.5 0.4999 l -9.0735 2.6884" style="stroke-width:3;stroke:aqua;fill:blue;" transform="rotate(4.3643 0 0 )"></path><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d=" M -8.2065 1.78 H -20.6661 C -20.6611 -13.8722 -12.4045 -20.1366 0.8363 -20.1187 C 17.2228 -20.1399 21.3684 -9.7224 21.2567 1.728 C 21.0604 8.2125 16.5963 14.445 9.547 21.5076 C 5.4469 24.9578 5.6242 27.9612 5.6242 29.6487 H -4.6514 C -4.733 29.0432 -4.5537 23.2473 -3.1277 21.0394 C 0.0788 16.0362 8.7954 6.9633 8.8118 1.7364 C 9.1206 -5.6137 6.1839 -9.2975 0.4172 -9.0496 C -5.5121 -9.0383 -8.5234 -5.4297 -8.2728 1.6668 M -5.0464 35.2605 H 5.9006 L 4.1682 43.8533 H -2.6161 Z" style="stroke:forestgreen;fill:lime;stroke-width:3;"></path></g><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round"></rect>' ,
            "deliler_vers_le_bas" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><g style="stroke-width:6" transform="   "></g><path d=" m 0 -47 h 24 v 8 h -19 v 13 h 19 v 8 h -19 v 13 h 19 v 8 h -19 v 11 h 35 l -40 34 l -40 -34 h 35 v -11 h -20 v -8 h 20 v -13 h -21 v -8 h 21 v -13 h -21 v -8 h 26 m 0 81 l 12 -10 h -25 l 13 10 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:black;fill:aqua;stroke-width:3;"></path>' ,
            "defiler_vers_le_haut" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><g style="stroke-width:6" transform="rotate(-180 0 0 )"><path d=" m 0 -47 h 24 v 8 h -19 v 13 h 19 v 8 h -19 v 13 h 19 v 8 h -19 v 11 h 35 l -40 34 l -40 -34 h 35 v -11 h -20 v -8 h 20 v -13 h -21 v -8 h 21 v -13 h -21 v -8 h 26 m 0 81 l 12 -10 h -25 l 13 10 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:black;fill:aqua;stroke-width:3;"></path></g>' ,
            "haut_de_page" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><g style="stroke-width:6" transform=""><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d=" M 0 -47 L 32 -47 L 32 -39 L 6 -39 L 30 -16 L 24 -10 L 5 -29 L 5 47 L -5 47 L -4 -29 L -24 -10 L -30 -17  L -6 -39 L -32 -39 L -32 -47 H 0" style="stroke:black;fill:aqua;stroke-width:3;"></path></g>' ,
            "bas_de_page" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><g style="stroke-width:6" transform=""><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d=" M 0 47 L 32 47 L 32 39 L 6 39 L 30 16 L 24 10 L 5 29 L 5 -47 L -5 -47 L -4 29 L -24 10 L -30 17 L -6 39 L -32 39 L -32 47 H 0" style="stroke:black;fill:aqua;stroke-width:3;"></path></g>' ,
            "nouveau_document" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><path d=" M 0 -35 C 5 -35 15 -35 25 -35 C 25 -20 25 20 25 35 C 15 35 -17 34 -25 35 C -25 25 -25 -5 -25 -10  L 0 -35 L 0 -10 L -25 -10 M 0 -2 L 0 26 M 14 12 L -15 12" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:black;fill:white;stroke-width:8;"></path>' ,
            "reordonner" : '<path d="M 0 -46 L 0 -36 C 0 -14 25 12 25 -17 C 25 -46 0 -19 0 4 L 0 17 L 20 17 L 0 46 L -20 17 L 0 17 " stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:white;fill:black;stroke-width:6;"></path><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round"></rect>' ,
            "renuméroter" : '<g stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:8;" fill="transparent" stroke="rgb(0, 0, 0)" stroke-width="1"><rect x="-50" y="-50" width="100" height="100" stroke-width="0.1"></rect><path d="M -45 -40 l 18 0 "></path><path d="M -45 -20 l 18 0 "></path><path d="M -45 0 l 18 0 "></path><path d="M -45 20 l 18 0 "></path><path d="M -45 40 l 18 0 "></path><path d="M 26 -40 l 18 0 "></path><path d="M 26 -20 l 18 0 "></path><path d="M 26 0 l 18 0 "></path><path d="M 26 20 l 18 0 "></path><path d="M 26 40 l 18 0 "></path><path d=" M -19 -40 C -13 -40 -11 -36 -10 -26 C -9 -15 -9 -3 -9 7 C -9 11 -9 20 4 20 L 4 33 L 19 20 L 4 6 L 4 20 " stroke-width="6" style="stroke:red;fill:transparent;stroke-width:8;"></path></g>' ,
            "loupe" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;stroke-opacity:0.5;opacity:0.5;"></rect><g><circle cx="14" cy="-14" r="29.25" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" transform="" style="stroke:red;fill:transparent;stroke-width:6;"></circle><path d=" M -4 8 C -10 6 -15 6 -18 9 C -23 14 -30 24 -37 32  A 8 8 0 1 0 -25 44 C -19 38 -10 28 -4 22 C -1 18 -1 14 -4 8" stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:transparent;stroke-width:6;"></path><circle cx="14" cy="-14" r="27" stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" style="stroke:rgb(0, 0, 0);fill:#4FC3F7;stroke-width:0.01;"></circle><path d=" M -3 7  C 12 -12 12 -12 31 -35 A 4 4 0 1 1 -3 7" stroke="rgb(0, 0, 0)" stroke-width="0.01" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:lightskyblue;stroke-width:0.01;"></path></g>' ,
            "compiler" : '<polygon points=" 45 0 40 8 42 17 34 23 32 32 23 34 17 42 8 40 0 45 -8 40 -17 42 -22 34 -32 32 -33 23 -41 17 -39 8 -45 0 -39 -8 -41 -17 -33 -22 -32 -32 -22 -33 -17 -41 -8 -39 0 -45 8 -39 17 -41 23 -33 32 -32 34 -22 42 -17 40 -8 45 0" style="stroke-width:5;stroke:rgb(0, 0, 0);fill:white;" transform=""></polygon><text x="-34" y="18" style="font-size:55;stroke-width:2;stroke:red;fill:lime;font-family:Verdana;stroke-opacity:1;fill-opacity:1;opacity:1; font:55px verdana;">01</text><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="5" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect>' ,
            "rond_rouge1" : '<circle cx="0" cy="0" r="40" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" style="stroke:rgb(0, 0, 0);fill:red;stroke-width:1;"></circle><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></rect>' ,
            "rond_vert1" : '<circle cx="0" cy="0" r="40" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" style="stroke:rgb(0, 0, 0);fill:lime;stroke-width:1;"></circle><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="0.1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></rect>' ,
            "lst_des_elts" : '<g stroke-linecap="round" fill="transparent" stroke="rgb(0, 0, 0)" stroke-linejoin="round" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:6;"><rect x="-50" y="-50" width="100" height="100" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.01;"></rect><path d=" M -25 -35 C -16 -35 29 -35 35 -35 C 35 -32 35 -28 35 -25 C 27 -25 -20 -25 -25 -25 a 8 8 0 1 1 0 -10"></path><path d="M -24 -5 C -15 -5 30 -5 36 -5 C 36 -2 36 2 36 5 C 28 5 -19 5 -24 5 a 8 8 0 1 1 0 -10"></path><path d="M -24 25 C -15 25 30 25 36 25 C 36 28 36 32 36 35 C 28 35 -19 35 -24 35 a 8 8 0 1 1 0 -10"></path></g>' ,
            "televerser" : ' <g transform="translate(-50 -50)" stroke-linejoin="miter"  stroke-linecap="square">  <path d=" M 8 8 L 78 8 L 93 23  L 93 92 L 8 92 L 8 8" style="stroke:rgb(0, 0, 0);fill:gray;stroke-width:6;fill-opacity:1;"></path>  <path d="M 20 13 L 20 16 " style="stroke:#424242;fill:dimgray;stroke-width:7;"></path>  <path  d="M 34 13 L 34 33 l 38 0 l 0 -20 l -38 0 " style="stroke:gainsboro;fill:gainsboro;stroke-width:5;stroke-opacity:1;"></path>  <path d="M 22 44 L 22 87 l 56 0 l 0 -43 l -56 0 " style="stroke:gainsboro;fill:gainsboro;stroke-width:5;stroke-opacity:1;"></path>  <path d="M 65 17L 65 29" style="stroke:#424242;fill:dimgray;stroke-width:8;"></path>  <path d="M 86 85L 86 85" style="stroke:lightgrey;fill:lightgrey;stroke-width:5;stroke-opacity:1;"></path>  <path d="M 24 85L 76 85" style="stroke:red;fill:lightgrey;stroke-width:9;stroke-opacity:1;"></path>  <path d="M 29 50 L 72 50 " style="stroke:#424242;fill:dimgray;stroke-width:6;"></path>  <path d="M 29 61 L 72 61 " style="stroke:#424242;fill:dimgray;stroke-width:6;"></path>  <path d="M 29 72 L 72 72 " style="stroke:#424242;fill:dimgray;stroke-width:6;"></path> </g> <path d=" M -50 -50 L 50 -50 l 0 100 l -100 0 l 0 -100 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></path> <path d=" M 0 -32  C 0 -25 0 19 0 30 L 18 9 H -18 L 0 30" stroke="rgb(0, 255, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:yellow;fill:yellow;stroke-width:10;"></path>' ,
            "recharger_la_page" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 255, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 255, 0);fill:transparent;stroke-width:0.01;"></rect><path d=" M 38 10 A 40 39 0 1 1 38 -10 L 21 -17  L 38 -10 L 38 -31" stroke="rgb(0, 255, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:transparent;stroke-width:10;"></path>' ,
            "voir" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><circle cx="20" cy="9" r="9" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" style="stroke:rgb(0, 0, 0);fill:black;stroke-width:1;"></circle><ellipse cx="-25" cy="0" rx="20" ry="38" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" transform="rotate(10 0 0 )" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:6;"></ellipse><ellipse cx="25" cy="0" rx="20" ry="38" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" transform="rotate(-10 0 0 )" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:6;"></ellipse><circle cx="-20" cy="9" r="9" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" style="stroke:rgb(0, 0, 0);fill:black;stroke-width:1;"></circle>' ,
            "calendrier" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect><path d=" M -40 -40 L 40 -40 l 0 80 l -80 0 v -80 m 0 20  h 80" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:6;"></path><path d="  m -17 -6   l 4 0   m 10 0   h 4   m 10 0   h 4   m 10 0   h 4   m -60 15   h 4   m 10 0   h 4   m 10 0   h 4   m 10 0   h 4   m 10 0   h 4   m -60 15   h 4   m 10 0   h 4   m 9 0   h 4 " stroke="rgb(0, 0, 0)" stroke-width="6" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:8;"></path><path d=" M -10 -30  H 6" stroke="rgb(0, 0, 0)" stroke-width="8" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform=""></path><path d=" M -15 -45 V -42  M 15 -45 V -42" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:10;"></path>' ,
            "masquer" : '<g fill="none" fill-rule="evenodd"><path fill="#FF0000" d="M 22 5   C 14 5 6 10 5 17     C 1 16 -3 16 -6 17     C -8 10 -14 5 -23 5     C -32 5 -40 12 -40 21     C -40 31 -32 39 -23 39     C -14 39 -6 31 -5 22     C -4 22 0 20 5 22     C 5 31 13 39 22 39     C 32 39 40 31 40 21     C 40 12 32 5 22 5     Z M -23 10   C -15 10 -10 15 -10 21     C -10 29 -15 34 -23 34     C -30 34 -35 29 -35 21     C -35 15 -30 10 -23 10     Z M 22 10   C 30 10 35 15 35 21     C 35 29 30 34 22 34     C 15 34 10 29 10 21     C 10 15 15 10 22 10     Z M 45 -6   H -45       V -1       H 45       V -6       Z M 17 -41   C 15 -44 15 -45 12 -44  L 0 -40L 0 -40L -12 -44   C -14 -45 -15 -44 -17 -41  L -28 -11   H 30    L 17 -41   Z "></path></g><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect>' ,
            "outils" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.01;"></rect><path stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" d=" M -40 -40 L -38 -42 L -32 -39 L -32 -35 L 12 8 L 15 5 L 20 10 C 19 14 21 16 25 15 L 40 30 L 30 40 L 15 25 C 16 21 14 19 10 20 L 5 15 L 8 12 L -35 -32  L -39 -32 L -42 -38 L -40 -40" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:3;"></path><path d=" M -35 35 L -40 30 L -9 -1 M -1 -9 L 12 -22 C 9 -27 5 -30 0 -30 L -2 -32 C 8 -39 18 -38 36 -25 C 34 -20 37 -18 40 -20 L 43 -17 L 31 -4 L 27 -7 C 29 -12 26 -14 22 -12 L 9 1 M -9 -1 L 1 9  L -30 40 L -35 35" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:3;"></path>' ,
            "clav_supp" : '<rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.01;"></rect><path d=" M -45 0 L -20 -25 L 45 -25 L 45 25 L -20 25 L -45 0 M -5 -15 L 25 15 M -5 15  L 25 -15" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:6;"></path>' ,
            "palette" : '<g><rect x="-50" y="-50" width="100" height="100" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.1;"></rect></g><path d="M -9 17 C -11 13 -36 21 -42 8 C -47 -8 -35 -42 -3 -42 C 15 -42 41 -31 42 4 C 42 39 1 53 -13 38 C -20 27 -7 20 -9 17 " stroke="red" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:#FFF9C4;stroke-width:6;"></path><circle cx="-22" cy="-11" r="9" stroke="red" stroke-width="1" fill="transparent" transform="" style="stroke:lime;fill:lime;stroke-width:1;"></circle><circle cx="-2" cy="-25" r="9.25" stroke="red" stroke-width="1" fill="transparent" transform="" style="stroke:violet;fill:violet;stroke-width:1;"></circle><circle cx="20" cy="-12" r="9" stroke="red" stroke-width="1" fill="transparent" transform="" style="stroke:gold;fill:gold;stroke-width:1;"></circle><circle cx="20" cy="12" r="9" stroke="red" stroke-width="1" fill="transparent" transform="" style="stroke:blue;fill:blue;stroke-width:1;"></circle><ellipse cx="-1" cy="19" rx="5.5" ry="4" stroke="red" stroke-width="6" fill="transparent" transform="translate(17 13) rotate(39 0 0)  " style="stroke:white;fill:white;stroke-width:6;"></ellipse>' ,
            "pdf" : '<g stroke-linecap="round" fill="transparent" stroke="rgb(0, 0, 0)" stroke-linejoin="round" style="stroke:rgb(0, 0, 0);fill:white;stroke-width:6;"><rect x="-50" y="-50" width="100" height="100" style="stroke:rgb(0, 0, 0);fill:transparent;stroke-width:0.01;"></rect><path d=" M -35 12 C -35 -4 -35 -45 -35 -45 L 15 -45 L 35 -25 L 35 11  M 35 -25 L 15 -25 L 15 -45 M -20 -15 L 19 -15 M -20 -5 L 19 -5 M -20 5 L 19 5" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:transparent;stroke-width:6;"></path><rect x="-45" y="11" width="90" height="37" stroke="rgb(0, 0, 0)" stroke-width="1" fill="transparent" stroke-linejoin="round" stroke-linecap="round" transform="" style="stroke:red;fill:red;stroke-width:1;"></rect><text x="-41" y="45" style="font-size:41.861;stroke-width:1.68;stroke:white;fill:white;font-family:Verdana;stroke-opacity:1;fill-opacity:1;font:40px verdana;">PDF</text></g>'
        };
        t+='<svg id="les_svg1" style="display:none;">';
        for(let i in les_svg){
            t+='<g id="les_svg1_' + i + '">' + les_svg[i] + '</g>';
            this.les_svg[i]='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50  100 100"><use xlink:href="#les_svg1_' + i + '"></use></svg>';
        }
        t+='</svg>';
        t+='<div id="vv_haut_de_page" role="navigation">';
        t+='    <div id="vv_nav">';
        t+='        <div id="vv_nav_gauche">';
        t+='            <button data-id_menu="-1" class="yy__bcar1" rev_clic1="m1(n1(__ig1),f1(affiche_page_d_accueil()))" title="page d\'accueil">' + this.les_svg.maison + '</button>';
        t+='            <button id="vv_bouton_messages" class="yy__bcar1" rev_clic1="m1(n1(__ig1),f1(affiche_ou_masque_les_messages()))" title="affiche ou masque les messages">' + this.les_svg.message + '</button>';
        t+='        </div>';
        t+='        <div id="vv_nav_centre">';
        t+='            <div id="vv_nav_centre_defilement" class="vv_nav_centre_defilement"></div>';
        t+='        </div>';
        t+='        <div id="vv_nav_droite">';
        t+='            <button data-id_menu="-2" class="yy__bcar1" id="vv_bouton_aide" rev_clic1="m1(n1(__fnt1),f1(lsto()))" title="apparences et aides">' + this.les_svg.apparences_et_aides + '</button>\n';
        t+='            <button data-id_menu="-3" class="yy__bcar1 yy__1" id="vv_bouton_connexion" rev_clic1="pm1(m1(n1(_connexion1),f1(page_connexion1())))" title="vers la page de connexion">' + this.les_svg.cle + '</button>\n';
        t+='        </div>';
        t+='    </div>';
        t+='</div>';
        t+='<div id="vv_messages" style="visibility:hidden;"></div>';
        t+='<div id="vv_contenu_principal" role="main"></div>';
        t+='<div id="vv_pied_de_page">';
        t+='      <button data-id_menu="-9" class="yy__bcar1" style="" rev_clic1="m1(n1(__ig1),f1(page_bas()))">' + this.les_svg.bas_de_page + '</button>';
        t+='      <button data-id_menu="-4" class="yy__bcar1" style="" rev_clic1="m1(n1(__ig1),f1(defilement_bas()))">' + this.les_svg.deliler_vers_le_bas + '</button>';
        t+='      <button data-id_menu="-5" class="yy__bcar1" style="" rev_clic1="m1(n1(__ig1),f1(defilement_haut()))">' + this.les_svg.defiler_vers_le_haut + '</button>';
        t+='      <button data-id_menu="-6" class="yy__bcar1" style="" rev_clic1="m1(n1(__ig1),f1(page_haut()))">' + this.les_svg.haut_de_page + '</button>';
        t+='      <div data-id_menu="-7" class="" style="display:flex;" id="vv_info_projet"></div>';
        t+='      <div data-id_menu="-8" class="" style="display:flex;" id="vv_info_connexion">' + this.les_svg.rond_rouge1 + '</div>';
        t+='</div>';
        t+='<dialog id="vv_sous_fenetre1"></dialog>';
        return t;
    }
    /*
      =============================================================================================================
    */
    defilement_bas( mat , d ){
        const décal=parseInt( 0.85 * (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) , 10 );
        window.scrollTo( {"top" : window.scrollY + décal ,"left" : 0 ,"behavior" : "smooth"} );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    defilement_haut( mat , d ){
        const décal=parseInt( 0.85 * (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) , 10 );
        window.scrollTo( {"top" : window.scrollY - décal ,"left" : 0 ,"behavior" : "smooth"} );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    page_haut( mat , d ){
        window.scrollTo( {"top" : 0 ,"left" : 0 ,"behavior" : "smooth"} );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    page_bas( mat , d ){
        window.scrollTo( {"top" : 999999 ,"left" : 0 ,"behavior" : "smooth"} );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    getCookie( name ){
        const match=document.cookie.match( new RegExp( "(^| )" + name + "=([^;]+)" ) );
        if(match){
            return(decodeURIComponent( match[2] ));
        }
        return null;
    }
    /*
      =============================================================================================================
    */
    nl2( e_originale ){
        var e=null;
        if(e_originale !== undefined){
            e=e_originale;
        }else{
            e=new Error();
        }
        if(!e.stack){
            try{
                /* IE ?? */
                throw e;
            }catch(e){
                if(!e.stack){
                    /* IE < 10 ? */
                    if(e.message){
                        let message=e.message;
                        if(e.lineno){
                            message+=' ^G ' + e.lineno;
                        }
                        if(e.filename){
                            message+=' ' + e.filename;
                        }
                        return message;
                    }else{
                        return 0;
                    }
                }
            }
        }
        var nom_fonction='';
        /* Un grand merci à https://rgx.tools/ */
        if(e_originale !== undefined){
            var stack=e.stack.toString().split( /\r\n|\n/ );
            if(stack.length === 1){
                let texte_erreur=stack[0].replace( /http:\/\// , '' );
                texte_erreur=texte_erreur.replace( /https:\/\// , '' );
                /* texte_erreur=texte_erreur.replace( /localhost/ , '' ); */
                texte_erreur=texte_erreur.replace( /\/f0\?n0=/ , '-' ).replace( /\(:/ , '' );
                texte_erreur=texte_erreur.replace( /\?__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
                texte_erreur=texte_erreur.replace( /\&__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
                return texte_erreur;
            }
            /* We want our caller's frame. It's index into |stack| depends on the */
            /* browser and browser version, so we need to search for the second frame: */
            var modele_champ_erreur=/:(\d+):(?:\d+)[^\d]*$/;
            var modele_champ_erreur2=/:(\d+):(\d+).*$/;
            var continuer=50;
            do{
                var ligne_erreur=stack.shift();
                try{
                    if(ligne_erreur.indexOf( ' at ' ) >= 0){
                        if(modele_champ_erreur2.exec( ligne_erreur ) !== null){
                            continuer=-1;
                        }
                    }
                }catch(e3){
                    continuer=-2;
                }
                continuer--;
            }while(continuer > 0 && stack.length > 0);
            if(continuer === -2){
                /* at nom_fonction (http://localhost/a/b/c/js/fichier.js:25:15) */
                /* var texte_erreur=stack.shift(); */
                /*
                  "    at #js_traiteDefinitionObjet (http://localhost:8001/f0?n0=w_rev_vers_js1_.js:2576:21)"
                */
                let texte_erreur=ligne_erreur.replace( /http:\/\// , '' );
                texte_erreur=texte_erreur.replace( /https:\/\// , '' );
                /* texte_erreur=texte_erreur.replace( /localhost/ , '' ); */
                texte_erreur=texte_erreur.replace( /\/f0\?n0=/ , '-' ).replace( /\(:/ , '' );
                texte_erreur=texte_erreur.replace( /\?__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
                texte_erreur=texte_erreur.replace( /\&__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
                /*
                  "    at #js_traiteDefinitionObjet (8001-w_rev_vers_js1_.js:2576:21)"
                */
                var numero_de_ligne=modele_champ_erreur.exec( texte_erreur )[1];
                var libelle_erreur='';
                try{
                    libelle_erreur='<br />' + e.stack.toString().split( /\r\n|\n/ )[0];
                } catch {}
                let tt01=new RegExp( 'localhost:' + this.__le_port );
                texte_erreur=texte_erreur.replace( tt01 , '' );
                texte_erreur=texte_erreur.replace( 'localhost' , '' );
                texte_erreur=texte_erreur.replace( / at /g , '<br />at ' );
                let le_message='<b>' + libelle_erreur + '</b>' + texte_erreur + '^G ' + numero_de_ligne;
                return le_message;
            }
        }else{
            var stack=e.stack.toString().split( /\r\n|\n/ );
            /* We want our caller's frame. It's index into |stack| depends on the */
            /* browser and browser version, so we need to search for the second frame: */
            var modele_champ_erreur=/:(\d+):(?:\d+)[^\d]*$/;
            do{
                var ligne_erreur=stack.shift();
            }while(!modele_champ_erreur.exec( ligne_erreur ) && stack.length);
            /* at nom_fonction (http://localhost/a/b/c/js/fichier.js:25:15) */
            let texte_erreur=stack.shift();
            /* texte_erreur=texte_erreur.replace(/http:\/\//g,'').replace(/https:\/\//g,'').replace(/localhost:\d{4}/,'').replace(/\/f0\?n0=/,'') */
            texte_erreur=texte_erreur.replace( /http:\/\//g , '' ).replace( /https:\/\//g , '' );
            texte_erreur=texte_erreur.replace( /localhost/g , '' );
            texte_erreur=texte_erreur.replace( /\?__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
            texte_erreur=texte_erreur.replace( /\&__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
            var nom_fichier=texte_erreur.match( /\/([^\/:]+):/ )[1];
            nom_fichier=nom_fichier.replace( /f0\?n0=/ , '' );
            if(texte_erreur.match( / at ([^\.]+) \(/ ) === null){
                if(texte_erreur.match( / at ([^]+) \(/ ) === null){
                    /*
                      dans firefox, il n'y a pas de " at ":
                      #traite_inline@http://www.exemple.fr/toto.js:290:31
                    */
                    if(texte_erreur.match( /([^]+)@/ )){
                        nom_fonction=texte_erreur.match( /([^]+)@/ )[1];
                    }
                }else{
                    nom_fonction=texte_erreur.match( / at ([^]+) \(/ )[1];
                }
            }else{
                nom_fonction=texte_erreur.match( / at ([^\.]+) \(/ )[1];
            }
            var numero_de_ligne=modele_champ_erreur.exec( texte_erreur )[1];
            return('^G ' + nom_fichier + ' ' + nom_fonction + ' ' + numero_de_ligne + ' ');
        }
    }
    /*
      =============================================================================================================
    */
    retablir_les_boutons_masques( __xva_param=null , contient_une_erreur=false ){
        while(this.#boutons_masques_avant_appel.length > 0){
            let elt=this.#boutons_masques_avant_appel.shift();
            elt.classList.remove( 'yy_invisible' );
            if(elt.hasAttribute( 'data-id_menu' )){
                let id=elt.getAttribute( 'data-id_menu' );
                let lst=document.getElementById( 'vv_nav' ).querySelectorAll( "[data-id_menu]" );
                for( let i=0 ; i < lst.length ; i++ ){
                    let aa=lst[i].getAttribute( 'data-id_menu' );
                    if(aa == id){
                        lst[i].classList.add( 'yy_b1_actif' );
                        /* console.log('on ajoute yy_b1_actif ','background:yellow;', lst[i] , '__xva_param=\n' , __xva_param ,'\n\n\n') */
                    }else{
                        lst[i].classList.remove( 'yy_b1_actif' );
                    }
                    if(lst[i].tagName.toLowerCase() === 'select'){
                        lst[i].selectedIndex=0;
                    }
                }
            }
            if(elt.hasAttribute( 'data-indicateur_graphique1' )
                       && elt.getAttribute( 'data-indicateur_graphique1' ) !== ''
                   || elt.hasAttribute( 'data-indicateur_graphique2' )
                       && elt.getAttribute( 'data-indicateur_graphique2' ) !== ''
            ){
                /*
                  yy__OK1 ou yy__OK2
                */
                let indice=1;
                let le_data='data-indicateur_graphique1';
                let tempo1=250;
                if(elt.hasAttribute( 'data-indicateur_graphique2' )){
                    indice=2;
                    le_data='data-indicateur_graphique2';
                    tempo1=150;
                }
                let la_classe_pour_okko='yy__OK' + indice;
                if(contient_une_erreur === true || __xva_param && __xva_param.hasOwnProperty( '__xst' ) && __xva_param.__xst !== 1){
                    la_classe_pour_okko='yy__KO' + indice;
                }
                let arg={"idtemp" : elt.getAttribute( le_data ) ,"la_classe_pour_okko" : la_classe_pour_okko ,"le_data" : le_data ,"tempo1" : tempo1 ,"elt" : elt};
                elt.classList.add( la_classe_pour_okko );
                setTimeout( function( arg ){
                        let la_classe_pour_okko=arg.la_classe_pour_okko;
                        arg.elt.classList.add( la_classe_pour_okko );
                        let arg1={"idtemp" : arg.idtemp ,"la_classe_pour_okko" : la_classe_pour_okko ,"le_data" : arg.le_data ,"tempo1" : arg.tempo1 ,"elt" : arg.elt};
                        setTimeout( function( arg1 ){
                                let la_classe_pour_okko=arg1.la_classe_pour_okko;
                                arg1.elt.classList.remove( la_classe_pour_okko );
                        } , arg1.tempo1 , arg1 );
                } , 0 , arg );
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    aller_a_la_page( mat , d , nom_de_module , fonction_liste , filtres , ref_zone=null , num_page=null , est_table_virtuelle=false , de_13='' ){
        let nom_de_zone='';
        if(ref_zone !== null){
            nom_de_zone=ref_zone;
        }else{
            let l01=mat.length;
            let __num_page=-1;
            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
                if(mat[i][2] === 'c'){
                    nom_de_zone=mat[i][1];
                }
            }
        }
        if(nom_de_zone !== ''){
            let __num_page=-1;
            if(ref_zone !== null){
                if(isNaN( num_page )){
                    try{
                        __num_page=parseInt( document.getElementById( ref_zone ).value , 10 );
                    }catch{
                        __num_page=0;
                    }
                }else{
                    __num_page=num_page;
                }
            }else{
                __num_page=parseInt( document.getElementById( nom_de_zone ).getAttribute( 'data-numero_page' ) , 10 );
            }
            if(__num_page >= 0){
                document.getElementById( '__num_page' ).value=__num_page;
                let lst=document.getElementById( fonction_liste ).querySelectorAll( "input" );
                filtres[fonction_liste]={};
                for( let i=0 ; i < lst.length ; i++ ){
                    if(lst[i].id){
                        if(lst[i].value === ''){
                        }else{
                            if(est_table_virtuelle === true){
                                filtres[fonction_liste][lst[i].id]=this.utf8ToAscii( lst[i].value );
                                if(filtres[fonction_liste][lst[i].id].indexOf( '%' ) >= 0){
                                    debugger;
                                }
                            }else{
                                filtres[fonction_liste][lst[i].id]=lst[i].value;
                            }
                        }
                    }
                }
                let __fo1={};
                __fo1[fonction_liste]=filtres[fonction_liste];
                let option_de_13='';
                if(de_13 !== ''){
                    option_de_13='de_13(' + de_13 + ')';
                }
                this.envoyer_un_colis_au_worker( {
                        "__xac" : 'pm1(m1(n1(' + nom_de_module + '),f1(' + fonction_liste + '(' + option_de_13 + '))))' ,
                        "__xva" : {"__fo1" : __fo1 ,"__co1" : fonction_liste}
                    } );
            }else{
                if(ref_zone == null){
                    setTimeout( ( a ) => {
                            (document.getElementById( a.nom_de_zone ).classList).remove( 'yy_invisible' );
                        } , 100 , {"nom_de_zone" : nom_de_zone} );
                }
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    la_liste_est_vide( __nbEnregs=null ){
        let o1='';
        o1+='<table border="1">';
        o1+='<tr>';
        if(__nbEnregs !== null){
            o1+='<th class="yy__0" style="font-size:1.3rem;padding:5px;line-height:1.1em;">veuillez renseigner les critères de recherche ( ' + __nbEnregs + ' enregistrements) </th>';
        }else{
            o1+='<th class="yy__0" style="font-size:1.3rem;padding:5px;">la liste est vide</th>';
        }
        o1+='</tr>';
        o1+='</table>';
        return o1;
    }
    /*
      =============================================================================================================
    */
    ma_trace1( ...p ){
        if(this.__deverminage === 0){
            return;
        }
        console.log( '%c===============================================================================================' , 'background-color:black;color:white;' );
        let tab=(new Error()).stack.split( '\n' );
        let e=tab[2];
        console.log( '->' + e );
        for(let a of p){
            console.log( a );
        }
        console.log( '' );
    }
    /*
      =============================================================================================================
    */
    fermer_la_sous_fenetre( mat , d ){
        try{
            this.#la_sous_fenetre1.removeAttribute( 'style' );
            this.#la_sous_fenetre1.className='';
        } catch {}
        this.maj_htm2( 'vv_sous_fenetre1' , '' );
        this.#la_sous_fenetre1.close();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    choisir_dans_sous_fenetre2( mat , d ){
        let l01=mat.length;
        let nom_champ_dans_parent2='';
        let nom_libelle_dans_parent2='';
        let id2='';
        let libelle2='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_champ_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_champ_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_libelle_dans_parent2' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_libelle_dans_parent2=mat[i + 1][1];
            }else if(mat[i][1] === 'id2' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id2=mat[i + 1][1];
            }else if(mat[i][1] === 'libelle2' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                libelle2=mat[i + 1][1];
            }
        }
        document.getElementById( nom_champ_dans_parent2 ).value=id2;
        this.maj_htm2( nom_libelle_dans_parent2 , '<div>' + libelle2.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' ) + '</div>' );
        try{
            if(document.getElementById( nom_champ_dans_parent2 ).parentNode.tagName.toUpperCase() === 'LABEL'){
                let lst=document.getElementById( nom_champ_dans_parent2 ).parentNode.querySelectorAll( '[data-libelle_de="' + nom_champ_dans_parent2 + '"]' );
                if(lst.length === 1){
                    lst[0].style.fontWeight='bold';
                    lst[0].style.opacity='1';
                }
            }
        }catch(e){}
        this.fermer_la_sous_fenetre();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    affiche_sous_fenetre1( le_cheml ){
        let contenu_a_afficher='<div id="vv_les_messages_dans_la_sous_fenetre"></div>';
        contenu_a_afficher+=le_cheml;
        let vv_sous_fenetre1=document.getElementById( 'vv_sous_fenetre1' );
        vv_sous_fenetre1.style.maxWidth='80vw';
        vv_sous_fenetre1.style.minWidth='min(80vw, ' + this.css_dimensions.t_fenetre + 'px)';
        vv_sous_fenetre1.style.overflowY='scroll';
        this.maj_htm1( vv_sous_fenetre1 , contenu_a_afficher );
        vv_sous_fenetre1.showModal();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    charger_script_dynamique( chemin_du_script ){
        let lst=document.getElementById( 'vv_head1' ).getElementsByTagName( 'script' );
        let trouvé=false;
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].src && lst[i].src.indexOf( chemin_du_script ) >= 0){
                trouvé=true;
                break;
            }
        }
        if(trouvé === false){
            let elt=document.createElement( 'script' );
            elt.setAttribute( 'type' , "text/javascript" );
            elt.setAttribute( 'src' , chemin_du_script );
            document.getElementById( 'vv_head1' ).appendChild( elt );
        }
    }
    /*
      =============================================================================================================
    */
    construire_navigation_pour_liste( __debut , __nbMax , __nbEnregs , __num_page ){
        let txtPar='';
        let p=document.getElementById( 'vv_ecran_liste_bouton_precedents' );
        if(__num_page > 0){
            p.setAttribute( 'data-numero_page' , __num_page - 1 );
            p.classList.remove( 'yy_suivant_precedent_inactif' );
            p.classList.add( 'yy_suivant_precedent_actif' );
            p.classList.add( 'yy_suivant_precedent_actif' );
            p.removeAttribute( 'disabled' );
        }else{
            p.setAttribute( 'data-numero_page' , '-1' );
            p.classList.add( 'yy_suivant_precedent_inactif' );
            p.classList.remove( 'yy_suivant_precedent_actif' );
            p.setAttribute( 'disabled' , 'true' );
        }
        let s=document.getElementById( 'vv_ecran_liste_bouton_suivants' );
        if(__debut + __nbMax < __nbEnregs){
            s.classList.remove( 'yy_suivant_precedent_inactif' );
            s.classList.add( 'yy_suivant_precedent_actif' );
            s.setAttribute( 'data-numero_page' , __num_page + 1 );
            s.removeAttribute( 'disabled' );
        }else{
            s.classList.remove( 'yy_suivant_precedent_actif' );
            s.classList.add( 'yy_suivant_precedent_inactif' );
            s.setAttribute( 'data-numero_page' , '-1' );
            s.setAttribute( 'disabled' , 'true' );
        }
        let t='';
        t+='page ';
        t+='<div style="display:inline-block;min-width:1em;text-align:right;">' + (__num_page + 1) + '</div>';
        t+='/';
        t+='<div style="display:inline-block;min-width:1em;text-align:left;">' + Math.ceil( __nbEnregs / __nbMax ).toLocaleString( undefined ) + '</div>';
        t+=' (<div style="display:inline-block;min-width:3em;text-align:left;">' + __nbEnregs.toLocaleString( undefined ) + '</div> enregistrements)';
        this.maj_htm2( 'vv_ecran_liste_zone_pages' , t );
    }
    /*
      =============================================================================================================
    */
    vv_ecran_liste_zones_navigation1( le_colis11 , vv_ecran_liste_boutons_avant , fonction_liste ){
        let o1='';
        if(le_colis11 !== null){
            /* && le_colis11.__xva.__formulaire1 !== null]{ */
            this.maj_htm2( 'vv_ecran_liste_boutons_avant' , vv_ecran_liste_boutons_avant );
            this.construire_navigation_pour_liste( /*  */ le_colis11.__xva.__debut , le_colis11.__xva.__nbMax , le_colis11.__xva[fonction_liste].nombre , le_colis11.__xva.__num_page );
        }
        return o1;
    }
    /*
      =============================================================================================================
    */
    delai_selectionner_champ_filtre(){
        setTimeout( () => {
                try{
                    let premier=null;
                    let non_vide=null;
                    let lst=document.getElementById( 'vv_ecran_liste_zone_filtre' ).querySelectorAll( 'input' );
                    for( let i=0 ; i < lst.length ; i++ ){
                        if(i === 0){
                            premier=lst[i];
                        }
                        if(lst[i].value && lst[i].value !== '' && non_vide === null && lst[i].type === 'text'){
                            non_vide=lst[i];
                        }
                    }
                    if(non_vide !== null){
                        non_vide.select();
                    }else{
                        if(premier !== null){
                            premier.select();
                        }
                    }
                } catch {}
        } , 100 );
    }
    /*
      =============================================================================================================
    */
    fi3( s ){
        if(s === null || s === undefined){
            return '';
        }
        let t=s + '';
        return(t.replace( /&quot;/g , '"' ).replace( /&gt;/g , '>' ).replace( /&lt;/g , '<' ).replace( /&amp;/g , '&' ));
    }
    /*
      =============================================================================================================
    */
    fi0( s ){
        let t=s + '';
        return(t.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' ));
    }
    /*
      =============================================================================================================
    */
    fi1( s ){
        let t=s + '';
        return(this.fi0( t.replace( /\\\'/ , '\'' ).replace( /\\\\/ , '\\' ) ));
    }
    /*
      =============================================================================================================
    */
    fi2( s ){
        if(s === null || s === undefined){
            return '';
        }
        let t=s + '';
        return(t.replace( /&/g , '&amp;' ).replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' ));
    }
    /*
      =============================================================================================================
    */
    est_entier( mot ){
        if( typeof mot === 'number'){
            let texte_mot=String( mot );
            if(texte_mot.indexOf( '.' ) >= 0){
                return false;
            }
            return true;
        }
        if( typeof mot !== 'string'){
            return false;
        }
        if(mot.indexOf( '.' ) >= 0){
            return false;
        }
        var le_test=!isNaN( mot ) && !isNaN( parseInt( mot , 10 ) );
        return le_test;
    }
    /*
      =============================================================================================================
    */
    est_num( mot ){
        if( typeof mot === 'number'){
            return true;
        }
        if( typeof mot !== 'string'){
            return false;
        }
        var le_test=!isNaN( mot ) && !isNaN( parseFloat( mot ) );
        return le_test;
    }
    /*
      =============================================================================================================
    */
    est_entier_positif( mot ){
        if(!this.est_entier( mot )){
            return false;
        }
        if(!this.est_num( mot )){
            return false;
        }
        let mot1=parseFloat( mot );
        if(mot1 === 0){
            return true;
        }
        let mot2=parseInt( mot , 10 );
        if(mot1 >= 0 && mot1 === mot2){
            return true;
        }
        return false;
    }
    /*
      =============================================================================================================
    */
    #faire_disparaitre_les_messages_OK( e ){
        let au_moins_un_a_garder=false;
        this.#timeout_de_dispatition_de_message=null;
        let rac=document.getElementById( 'vv_les_messages_dans_la_sous_fenetre' );
        if(rac === null){
            rac=document.getElementById( 'vv_messages' );
        }
        let lst=rac.getElementsByTagName( 'div' );
        let a_supprimer=[];
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].parentNode === rac){
                if(lst[i].id && lst[i].id === 'vv_supprimer_les_messages'){
                }else{
                    if(lst[i].className
                           && (lst[i].className.indexOf( 'yy__1' ) >= 0
                               || lst[i].className.indexOf( 'yy__3' ) >= 0
                               || lst[i].className.indexOf( 'yy__xsu' ) >= 0
                               || lst[i].className.indexOf( 'yy__xif' ) >= 0)
                    ){
                        a_supprimer.push( i );
                    }else{
                        au_moins_un_a_garder=true;
                    }
                }
            }
        }
        if(au_moins_un_a_garder === false){
            this.supprimer_les_messages( null );
        }else{
            for( let i=a_supprimer.length - 1 ; i >= 0 ; i-- ){
                lst[a_supprimer[i]].remove();
            }
        }
    }
    /*
      =============================================================================================================
    */
    masquer_ou_afficher( mat , ind ){
        let l01=mat.length;
        let zone_source='';
        for( let i=ind + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][2] === 'f' && mat[i][1] === 'zone_source' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_source=mat[i + 1][1];
            }
        }
        if(zone_source !== ''){
            let t1=document.getElementById( zone_source );
            if(t1){
                if(t1.style.display === 'none'){
                    t1.style.display='';
                }else{
                    t1.style.display='none';
                }
                return({"__xst" : __xsu});
            }
        }
        return({"__xst" : __xer ,"__xme" : this.nl2()});
    }
    /*
      =============================================================================================================
    */
    affiche_ou_masque_les_messages( mat , d ){
        if(document.getElementById( 'vv_messages' ).style.visibility === 'hidden'){
            this.affiche_les_messages();
            document.getElementById( 'vv_messages' ).style.visibility='visible';
        }else{
            document.getElementById( 'vv_messages' ).style.visibility='hidden';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    masquer_la_zone_message(){
        document.getElementById( 'vv_messages' ).style.visibility='hidden';
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    agrandir_la_zone_message(){
        let a1=document.getElementById( 'vv_les_messages_dans_la_sous_fenetre' );
        if(a1 === null){
            a1=document.getElementById( 'vv_messages' );
        }
        if(a1.style.maxHeight !== '70vh'){
            a1.style.maxHeight='70vh';
        }else{
            a1.style.maxHeight='20vh';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_les_messages( mat=[] ){
        let a1=document.getElementById( 'vv_les_messages_dans_la_sous_fenetre' );
        if(a1 === null){
            a1=document.getElementById( 'vv_messages' );
        }
        this.maj_htm1( a1 , '' );
        a1.style.visibility='hidden';
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajoute_message( obj ){
        /*#
          if(this.__deverminage === 0 && obj.hasOwnProperty( '__xst' ) && parseInt( obj.__xst , 10 ) === __xdv){
              return;
          }
        */
        /* ancien empiler_erreur */
        let message='';
        if(obj.hasOwnProperty( '__xme' )){
            if( typeof obj.__xme === 'string'){
                message=obj.__xme.replace( /\?__version=\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_\d{2}_\d{3}/g , '' );
            }
        }
        try{
            let t='';
            let la_zone='vv_les_messages_dans_la_sous_fenetre';
            let a1=document.getElementById( la_zone );
            if(a1 === null){
                la_zone='vv_messages';
                a1=document.getElementById( la_zone );
            }
            let la_classe=this.est_num( obj.__xst ) ? ( 'yy__' + obj.__xst ) : ( 'yy' + obj.__xst );
            if(message === '__nur_ko1_'){
                let tt='';
                tt+='<div style="display:flex;">';
                tt+='<div>';
                tt+='cet enregistrement a été mis à jour par un autre utilisateur<br />veuillez recharger la page et modifier à nouveau';
                tt+='</div>';
                tt+='<div>';
                tt+='<button class="yy__bcar1 yy__1" title="rechargez la page"  rev_clic1="m1(n1(__ig1),f1(recharger_la_page()))">' + this.les_svg.recharger_la_page + '</button>';
                tt+='</div>';
                tt+='</div>';
                message=tt;
            }
            if(obj.hasOwnProperty( 'lig_col' )){
                t+='<button class="yy_b1 ' + la_classe + '"  rev_clic1="';
                t+='m1(n1(__fnt1),f1(placer_le_curseur_en_lig_col1(';
                t+=' zone_source(' + (obj.zone_edition === undefined ? ( __ig1.zone_d_edition_en_cours ) : ( obj.zone_edition )) + '),';
                t+=' ligne(' + obj.lig_col[0] + '),';
                t+=' colonne(' + obj.lig_col[1] + '),';
                t+=')))';
                t+='" title="aller à la ligne" >lig_col[' + obj.lig_col[0] + ',' + obj.lig_col[1] + ']</button>';
                message=t + message;
            }
            t='<div class="' + la_classe + '">' + message + '</div>';
            if(a1.innerHTML === ''){
                this.maj_htm1( a1 , t );
            }else{
                let temp=document.createElement( 'div' );
                temp.setAttribute( 'class' , la_classe );
                this.maj_htm1( temp , t );
                a1.insertBefore( temp , document.getElementById( la_zone ).firstChild );
            }
        }catch(e2){
            console.log( '%ce2=' + e2.stack , 'background:yellow;color:black;' );
        }
        let cumul_message=__xsu;
        if(obj.hasOwnProperty( 'cumul_message' ) && obj.cumul_message === __xer){
            cumul_message=__xer;
        }
        return({"__xst" : obj.__xst ,"cumul_message" : cumul_message});
    }
    /*
      =============================================================================================================
    */
    #action_change_ou_entree( e , action ){
        let mat=null;
        let obj1=this.__rev1.rev_tcm( action );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {
                    "__xst" : __xer ,
                    "__xme" : 'Dans #action_change_ou_entree<br />action="<b>' + this.fi1( action ) + '</b>",erreur de convertion de source en matrice ' + this.nl2() + '<br />' + obj1.__xme
                } );
            this.affiche_les_messages();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        mat=obj1.__xva;
        let obj=this.__xac( mat , 0 , null );
        if(obj.__xst === __xer){
            this.ajoute_message( {
                    "__xst" : __xer ,
                    "__xme" : 'le source de #action_change_ou_entree :"<b>' + source + '</b>" ne provoque pas d\'action fo1() , pm1() ou m1()' + this.nl2()
                } );
            this.affiche_les_messages();
            this.retablir_les_boutons_masques();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    /*
      #quand_change_ou_entree( e ){
      e.stopPropagation();
      let elt=e.target;
      let action=elt.getAttribute( 'data-rev_change_ou_entree' );
      do{
      if(action === null){
      elt=elt.parentNode;
      action=elt.getAttribute( 'data-rev_change_ou_entree' );
      }
      }while(action === null);
      if(action !== null){
      // console.log( 'action=' , action ,e ); 
      elt.classList.add( 'yy_invisible' );
      this.#boutons_masques_avant_appel.push( elt );
      this.#action_change_ou_entree( e , action );
      }
      }
    */
    /*
      =============================================================================================================
    */
    quand_change( e ){
        try{
            e.stopPropagation();
        } catch {}
        let elt=e.target;
        let action=elt.getAttribute( 'data-rev_change' );
        do{
            if(action === null){
                elt=elt.parentNode;
                action=elt.getAttribute( 'data-rev_change' );
            }
        }while(action === null);
        if(action !== null && action !== ''){
            this.#action_change_ou_entree( e , action );
        }else{
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        return false;
    }
    /*
      =============================================================================================================
    */
    #blur_sur_editeur1( e ){
        try{
            this.maj_htm1( this.#vv_div_des_positions_du_curseur , '' );
        } catch {}
    }
    /*
      =============================================================================================================
    */
    #mouse_up_sur_editeur1( e ){
        let trouve=false;
        for( let i=0 ; i < this.zones_des_editeur.length ; i++ ){
            if(this.zones_des_editeur[i].id === e.target.id){
                trouve=i;
                break;
            }
        }
        var zoneSource=document.getElementById( e.target.id );
        if(trouve === false){
            this.zones_des_editeur.push( {"id" : e.target.id ,"position" : zoneSource.selectionStart} );
        }else{
            this.zones_des_editeur[trouve].position=zoneSource.selectionStart;
        }
        /* console.log( this.zones_des_editeur ); */
        let le_texte_a_afficher=zoneSource.selectionStart;
        if(zoneSource.selectionStart > 0){
            let lng=zoneSource.value.substr( 0 , zoneSource.selectionStart ).split( '\n' ).length;
            le_texte_a_afficher+=' [' + lng + ']';
        }
        this.maj_htm1( this.#vv_div_des_positions_du_curseur , le_texte_a_afficher );
        this.derniere_zone_editee=zoneSource;
        this.position_dans_la_derniere_zone_editee=zoneSource.selectionStart;
        var ttt=zoneSource.getBoundingClientRect();
        this.#vv_div_des_positions_du_curseur.style.top=((parseInt( ttt.bottom , 10 ) + document.documentElement.scrollTop) - 12) + 'px';
        this.#vv_div_des_positions_du_curseur.style.left=(parseInt( ttt.left , 10 ) + document.documentElement.scrollLeft) + 'px';
        /* this.#vv_div_des_positions_du_curseur.style.left=document.documentElement.scrollLeft + 'px'; */
        return false;
    }
    /*
      =============================================================================================================
    */
    #analyse_key_up_editeur1( e ){
        var i=0;
        var j=0;
        var c='';
        var a_inserer='';
        var tabtext=[];
        /* var elem=this.#global_tableau_des_textareas[e.target.id]; */
        var zoneSource=document.getElementById( e.target.id );
        this.maj_htm1( this.#vv_div_des_positions_du_curseur , zoneSource.selectionStart );
        this.derniere_zone_editee=zoneSource;
        this.position_dans_la_derniere_zone_editee=zoneSource.selectionStart;
        var ttt=zoneSource.getBoundingClientRect();
        var type_editeur=zoneSource.getAttribute( 'data-editeur1' );
        this.#vv_div_des_positions_du_curseur.style.top=((parseInt( ttt.bottom , 10 ) + document.documentElement.scrollTop) - 10) + 'px';
        this.#vv_div_des_positions_du_curseur.style.left=(parseInt( ttt.left , 10 ) + document.documentElement.scrollLeft) + 'px';
        if(e.keyCode === 36){
            /* touche home : on décale le scroll au début et toute la page aussi */
            zoneSource.scrollTo( {"left" : 0} );
            window.scrollTo( {"left" : 0} );
        }else if(e.keyCode == 13){
            /* retour chariot */
            var scroll_initial=zoneSource.scrollTop;
            var startPos=zoneSource.selectionStart;
            var endPos=zoneSource.selectionEnd;
            var contenu=new String( zoneSource.value );
            if(startPos > 2){
                var ligne_precedente='';
                for( i=startPos - 2 ; i >= 0 ; i-- ){
                    c=contenu.substr( i , 1 );
                    if(c === '\n' || c === '\r'){
                        break;
                    }
                    ligne_precedente=c + ligne_precedente;
                }
                j=0;
                for( i=0 ; i < ligne_precedente.length ; i++ ){
                    j=i;
                    if(ligne_precedente.substr( i , 1 ) !== ' '){
                        break;
                    }
                    if(i === ligne_precedente.length - 1){
                        j++;
                    }
                }
                if(type_editeur === 'rev'){
                    if(contenu.substr( startPos - 2 , 1 ) === '('){
                        /* 1833 à vérifier */
                        a_inserer=' '.repeat( j + 3 );
                        /* NBESPACESREV */
                        __ig1.position_dans_la_derniere_zone_editee+=j + 3;
                    }else{
                        a_inserer=' '.repeat( j );
                        __ig1.position_dans_la_derniere_zone_editee+=j;
                    }
                }else{
                    if(contenu.substr( startPos - 2 , 1 ) === '{'){
                        a_inserer=' '.repeat( j + 4 );
                        /* NBESPACESSOURCEPRODUIT */
                    }else{
                        a_inserer=' '.repeat( j );
                    }
                }
                var nouveau_contenu=contenu.substring( 0 , startPos ) + a_inserer + contenu.substring( endPos );
                /* un point virgule est-il en trop ? */
                zoneSource.value=nouveau_contenu;
                zoneSource.selectionStart=startPos + a_inserer.length;
                zoneSource.selectionEnd=startPos + a_inserer.length;
            }
        }else if(e.keyCode == 86 && e.ctrlKey == true){
            /*
              pour une raison que je ne comprends pas,
              Google Chrome fait bouger le scroll vertical d'une textarea
              quand on sélectionne une ligne y compris le retour à la ligne de fin
              et qu'on la copie sur elle même ... dans certains cas
              
            */
            /*
              if(zoneSource.scrollTop !== this.#global_tableau_des_textareas[e.target.id].mon_decallage_haut){
              zoneSource.scrollTop=this.#global_tableau_des_textareas[e.target.id].mon_decallage_haut;
              }
            */
        }
    }
    /*
      =============================================================================================================
    */
    quand_keyup( e ){
        if(e.keyCode === 13){
            this.quand_click( e );
        }
    }
    /*
      =============================================================================================================
    */
    affiche_les_messages( obj=null , le_colis11=null ){
        let bouton_supp='';
        bouton_supp+='<button class="yy_b1 yy__2 " rev_clic1="m1(n1(' + this.moi + '),f1(supprimer_les_messages()))" style="margin:0;display: inline-flex;" title="supprimer les messages">';
        bouton_supp+='<div style="width: 1em;height: 1em;display: inline-block;">';
        bouton_supp+='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50  100 100"><use xlink:href="#les_svg1_poubelle"></use></svg>';
        bouton_supp+='</div>';
        bouton_supp+='<div style="line-height: calc(var(--t_police) - 1px);"> les messages</div>';
        bouton_supp+='</button>';
        let bouton_agrandir_retrecir='';
        bouton_agrandir_retrecir+='<button class="yy_svg1 yy__1" style="margin:0;" rev_clic1="m1(n1(' + this.moi + '),f1(agrandir_la_zone_message()))" title="agrandir/retrécir la zone messages">' + this.les_svg.agrandir + '</button>';
        bouton_agrandir_retrecir+='<button class="yy_svg1 yy__3" style="margin:0;" rev_clic1="m1(n1(' + this.moi + '),f1(masquer_la_zone_message()))" title="masquer la zone messages">' + this.les_svg.masquer + '</button>';
        if(obj !== null && !Array.isArray( obj )){
            this.ajoute_message( obj );
        }
        let dans_sous_fenetre=true;
        let a1=document.getElementById( 'vv_les_messages_dans_la_sous_fenetre' );
        if(a1 === null){
            a1=document.getElementById( 'vv_messages' );
            dans_sous_fenetre=false;
        }
        let lst=a1.getElementsByTagName( 'div' );
        for( let i=lst.length - 1 ; i >= 0 ; i-- ){
            if(lst[i].id === "vv_supprimer_les_messages"){
                lst[i].remove();
                break;
            }
        }
        if(a1.innerHTML === ''){
            let texte_a_afficher='rien à dire :-)';
            let cumul=[];
            if(le_colis11 !== null){
                for(let i in le_colis11.__xsi){
                    for(let j in le_colis11.__xsi[i]){
                        cumul.push( [i,le_colis11.__xsi[i][j]] );
                    }
                }
            }
            if(cumul.length === 0){
                let vv_supprimer_les_messages=document.createElement( 'div' );
                vv_supprimer_les_messages.setAttribute( 'id' , "vv_supprimer_les_messages" );
                vv_supprimer_les_messages.setAttribute( 'class' , "yy__1" );
                this.maj_htm1( vv_supprimer_les_messages , texte_a_afficher );
                a1.insertBefore( vv_supprimer_les_messages , a1.firstChild );
            }else{
                a1.style.visibility='visible';
                let vv_supprimer_les_messages=document.createElement( 'div' );
                vv_supprimer_les_messages.setAttribute( 'id' , "vv_supprimer_les_messages" );
                vv_supprimer_les_messages.setAttribute( 'class' , "yy__1" );
                let t='';
                t+=bouton_supp;
                /* '<button class="yy_b1 yy__2 "  rev_clic1="m1(n1(__ig1),f1(supprimer_les_messages()))" style="margin:0;" title="supprimer les messages">🗑 les messages</button>'; */
                if(dans_sous_fenetre === false){
                    t+=bouton_agrandir_retrecir;
                }
                this.maj_htm1( vv_supprimer_les_messages , t );
                a1.insertBefore( vv_supprimer_les_messages , a1.firstChild );
                for( let i=0 ; i < cumul.length ; i++ ){
                    let div1=document.createElement( 'div' );
                    div1.className='yy__' + cumul[i][0];
                    this.maj_htm1( div1 , cumul[i][1] );
                    a1.appendChild( div1 );
                }
            }
        }else{
            let vv_supprimer_les_messages=document.createElement( 'div' );
            vv_supprimer_les_messages.setAttribute( 'id' , "vv_supprimer_les_messages" );
            vv_supprimer_les_messages.setAttribute( 'class' , "yy__1" );
            let t='';
            t+=bouton_supp;
            /* '<button class="yy_b1 yy__2 "  rev_clic1="m1(n1(__ig1),f1(supprimer_les_messages()))" style="margin:0;" title="supprimer les messages">🗑 les messages</button>'; */
            if(dans_sous_fenetre === false){
                t+=bouton_agrandir_retrecir;
            }
            this.maj_htm1( vv_supprimer_les_messages , t );
            a1.insertBefore( vv_supprimer_les_messages , a1.firstChild );
            if(dans_sous_fenetre === true){
                if(a1.innerHTML.indexOf( 'class="yy__0"' ) >= 0 || a1.innerHTML.indexOf( 'class="yy__2"' ) >= 0){
                    try{
                        document.getElementById( 'vv_sous_fenetre1' ).scrollTo( {"top" : 0 ,"left" : 0 ,"behavior" : "smooth"} );
                    } catch {}
                }
            }
        }
        try{
            a1.style.visibility='visible';
        }catch(e2){}
        if(this.#timeout_de_dispatition_de_message === null){
            this.#timeout_de_dispatition_de_message=setTimeout( this.#faire_disparaitre_les_messages_OK.bind( this ) , 1000 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_hash_init( mat , d ){
        /* console.log('%cdans maj_hash_init','color:yellow;background:red;' ); */
        let o=this.__rev1.matrice_vers_source_rev1( mat , d , false , d + 1 );
        if(o.__xst === __xsu){
            /* debugger */
            window.location.hash='#' + o.__xva;
        }else{
            window.location.hash='#';
        }
        this.maj_hash_init_fait=true;
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_hash( mat , d ){
        this.#changement_hash_par_programme=true;
        let tmp=this.__rev1.matrice_vers_source_rev1( mat , 0 , true , 1 );
        /* console.log('dans maj_hash' + ' ' + tmp.__xva + ' this.maj_hash_init_fait=',this.maj_hash_init_fait ) */
        this.maj_hash_fait=true;
        if(this.maj_hash_init_fait === true){
            this.maj_hash_init_fait=false;
            return({"__xst" : __xsu});
        }
        let l01=mat.length;
        let les_elements_a_supprimer=[];
        /*
          on repère les pm1() pour ne garder que le premier
        */
        let nombre_de_pm=0;
        let i_du_dernier_pm=0;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'pm1' && mat[i][2] === 'f'){
                nombre_de_pm++;
                i_du_dernier_pm=i;
            }
        }
        if(nombre_de_pm > 1){
            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
                if(mat[i][1] === 'pm1' && mat[i][2] === 'f'){
                    if(i < i_du_dernier_pm){
                        les_elements_a_supprimer.push( i );
                    }
                }
            }
        }
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'm1' && mat[i][2] === 'f'){
                let indice=0;
                let n1='';
                for( let j=i + 1 ; j < l01 ; j=mat[j][12] ){
                    if('n1' === mat[j][1] && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                        n1=mat[j + 1][1];
                    }else if('f1' === mat[j][1] && mat[j][2] === 'f' && indice === 0){
                        indice=j;
                    }
                }
                if(indice > 0 && n1 !== ''){
                    if(n1 === '__ig1'){
                        if(mat[indice][8] > 0
                               && (mat[indice + 1][1] === 'maj_contenu1'
                                   || mat[indice + 1][1] === 'maj_hash_init'
                                   || mat[indice + 1][1] === 'maj_menu'
                                   || mat[indice + 1][1] === 'fermer_la_sous_fenetre')
                        ){
                            les_elements_a_supprimer.push( i );
                        }
                    }
                }
            }else if(mat[i][1] === 'pm1' && mat[i][2] === 'f'){
            }else{
                console.log( mat[i][1] );
            }
        }
        if(l01 > 0 && mat[d][1] === 'maj_hash' && mat[d][2] === 'f' && mat[d][8] === 0){
            les_elements_a_supprimer.push( d );
        }
        les_elements_a_supprimer.sort( ( a , b ) => {
                return(a - b);
        } );
        let mat2=JSON.parse( JSON.stringify( mat ) );
        for( let i=les_elements_a_supprimer.length - 1 ; i >= 0 ; i-- ){
            this.__rev1.supprimer_un_element_de_la_matrice( mat2 , les_elements_a_supprimer[i] , 0 );
        }
        let obj1=this.__rev1.matrice_vers_source_rev1( mat2 , 0 , false , 1 );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : this.nl2()} );
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        let hash=obj1.__xva;
        this.#redirecting=true;
        window.location.hash='#' + hash;
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    init0( mat , d , __xva_param ){
        try{
            if(this._CA_ === 1){
                this.maj_htm2( 'vv_info_projet' , '<div class="yy_texte_clair_fond_fonce" title="projet ' + __xva_param.chi_id_projet + '" style="margin:auto;">p' + __xva_param.chi_id_projet + '/' + __xva_param.chp_nom_de_connexion_utilisateur.substr( 0 , 3 ) + '</div>' );
            }else{
                if(__xva_param.chi_id_utilisateur === 0){
                    this.maj_htm2( 'vv_info_projet' , '<div class="yy_texte_clair_fond_fonce" title="utilisateur ' + __xva_param.chi_id_utilisateur + '" style="margin:auto;"></div>' );
                }else{
                    this.maj_htm2( 'vv_info_projet' , '<div class="yy_texte_clair_fond_fonce" title="utilisateur ' + __xva_param.chp_nom_de_connexion_utilisateur + '" style="margin:auto;">' + __xva_param.chp_nom_de_connexion_utilisateur.substr( 0 , 3 ) + '</div>' );
                }
            }
        } catch {}
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    activer_menu( id ){
        /* utilisé pour les boutons home/paramètres/connexion */
        let lst=document.getElementById( 'vv_nav' ).querySelectorAll( "[data-id_menu]" );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].tagName.toLowerCase() === 'select'){
                if(lst[i].getAttribute( 'data-id_menu' ) === id){
                    lst[i].classList.add( 'yy_b1_actif' );
                }else{
                    lst[i].selectedIndex=0;
                    lst[i].classList.remove( 'yy_b1_actif' );
                }
            }else{
                if(lst[i].getAttribute( 'data-id_menu' ) === id){
                    lst[i].classList.add( 'yy_b1_actif' );
                }else{
                    lst[i].classList.remove( 'yy_b1_actif' );
                }
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_htm2( nzt , t ){
        /* mise à jour par nom de zone en texte */
        document.getElementById( nzt ).innerHTML=t;
        if(false && this.__deverminage === 2){
            let re=document.getElementById( nzt );
            let lst1=re.getElementsByTagName( '*' );
            for( let i=0 ; i < lst1.length ; i++ ){
                let lst2=lst1[i].getAttributeNames( '*' );
                for(let j in lst2){
                    try{
                        if(lst2[j].substr( 0 , 4 ) === 'rev_' && !['button','input','select'].includes( lst1[i].tagName.toLowerCase() )){
                            console.log( '%ctag à passer en button' , 'color:red;background:yellow;' , lst1[i] );
                        }
                    }catch(ee){
                        debugger;
                    }
                }
            }
        }
    }
    /*
      =============================================================================================================
    */
    maj_htm1( z , t ){
        if( typeof z === 'string'){
            document.getElementById( z ).innerHTML=t;
        }else{
            z.innerHTML=t;
        }
        if(this.__deverminage === 2){
            let re=null;
            if( typeof z === 'string'){
                re=document.getElementById( z );
            }else{
                re=z;
            }
            let lst1=re.getElementsByTagName( '*' );
            for( let i=0 ; i < lst1.length ; i++ ){
                let lst2=lst1[i].getAttributeNames( '*' );
                for(let j in lst2){
                    try{
                        if(lst2[j].substr( 0 , 4 ) === 'rev_' && !['button','input','select'].includes( lst1[i].tagName.toLowerCase() )){
                            console.log( '%ctag à passer en button' , 'color:red;background:yellow;' , lst1[i] );
                        }
                    }catch(ee){
                        debugger;
                    }
                }
            }
        }
    }
    /*
      =============================================================================================================
    */
    maj_contenu_principal( t ){
        this.maj_htm2( 'vv_contenu_principal' , t );
        let lst1=document.querySelectorAll( "[data-editeur1]" );
        for( let i=0 ; i < lst1.length ; i++ ){
            if(!lst1[i].getAttribute( 'data-rev_event' )){
                lst1[i].addEventListener( 'blur' , this.#blur_sur_editeur1.bind( this ) );
                lst1[i].addEventListener( 'mouseup' , this.#mouse_up_sur_editeur1.bind( this ) );
                lst1[i].addEventListener( 'keyup' , this.#analyse_key_up_editeur1.bind( this ) );
                lst1[i].setAttribute( "data-rev_event" , "1" );
            }
        }
        window.scrollTo( {"top" : 0 ,"left" : 0 ,"behavior" : "smooth"} );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_title_htm1( t ){
        try{
            t=t.replace( /liste des/ , '⬱' );
            document.getElementById( 'vv_titre1' ).innerText=t;
        } catch {}
        let a=document.getElementById( 'vv_bouton_retour_a_la_liste' );
        if(a){
            let b=a.getBoundingClientRect();
            if(b.x < 0){
                try{
                    a.style.marginLeft='0px';
                } catch {}
            }
        }
    }
    /*
      =============================================================================================================
    */
    maj_contenu( mat , d , le_colis11 ){
        let l01=mat.length;
        let id='';
        let type_cible='';
        let xva='';
        let valeur_de_champ='';
        let valeur_de_style='';
        let nom_du_style='';
        let dimension='';
        let valeur_constante='';
        let type_constante=0;
        let nom_de_la_classe='';
        let nom_du_champ='';
        for( let k=d + 1 ; k < l01 ; k=mat[k][12] ){
            if(mat[k][1] === 'maj_hash' && mat[k][2] === 'f'){
                debugger;
                this.avec_maj_de_hash=__xsu;
            }else if(mat[k][1] === 'id' && mat[k][2] === 'f' && mat[k][8] === 1 && mat[k + 1][2] === 'c'){
                id=mat[k + 1][1];
            }else if(mat[k][1] === 'type_cible' && mat[k][2] === 'f' && mat[k][8] === 1 && mat[k + 1][2] === 'c'){
                type_cible=mat[k + 1][1];
            }else if(mat[k][1] === 'valeur' && mat[k][2] === 'f'){
                for( let l=k + 1 ; l < l01 ; l=mat[l][12] ){
                    if(mat[l][1] === '__xva' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        xva=mat[l + 1][1];
                    }else if(mat[l][1] === 'valeur_de_champ' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        valeur_de_champ=mat[l + 1][1];
                    }else if(mat[l][1] === 'valeur_de_style' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        valeur_de_style=mat[l + 1][1];
                    }else if(mat[l][1] === 'nom_du_style' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        nom_du_style=mat[l + 1][1];
                    }else if(mat[l][1] === 'nom_de_la_classe' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        nom_de_la_classe=mat[l + 1][1];
                    }else if(mat[l][1] === 'dimension' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        dimension=mat[l + 1][1];
                    }else if(mat[l][1] === 'nom_du_champ' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        nom_du_champ=mat[l + 1][1];
                    }else if(mat[l][1] === 'valeur_constante' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        valeur_constante=mat[l + 1][1];
                        type_constante=mat[l + 1][4];
                    }
                }
            }
        }
        if(this.avec_maj_de_hash === __xsu){
        }else if(id !== '' && type_cible === 'valeur_de_champ' && nom_du_champ !== ''){
            document.getElementById( id ).value=document.getElementById( nom_du_champ ).value;
        }else if(id !== '' && type_cible === 'inner_html' && xva !== '' && le_colis11 !== null){
            try{
                this.maj_htm2( id , le_colis11.__xva[xva] );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'inner_html' && valeur_de_champ !== ''){
            try{
                this.maj_htm2( id , document.getElementById( valeur_de_champ ).value );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'libelle_html'){
            try{
                this.maj_htm2( id , valeur_constante );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'valeur_constante'){
            try{
                if(type_constante === 1){
                    document.getElementById( id ).value=valeur_constante.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' );
                }else{
                    document.getElementById( id ).value=valeur_constante;
                }
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'style' && valeur_de_champ !== ''){
            try{
                document.getElementById( id ).style[nom_du_style]=document.getElementById( valeur_de_champ ).value + dimension;
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'style' && valeur_de_style !== ''){
            try{
                document.getElementById( id ).style[nom_du_style]=valeur_de_style;
            }catch(e){
                console.warn( '%cla zone ' + id + ' n\'a pa élé trouvée' , 'background:yellow;' );
            }
        }else if(id !== '' && type_cible === 'supprimer_class' && nom_de_la_classe !== '' && le_colis11 !== null){
            try{
                document.getElementById( id ).classList.remove( nom_de_la_classe );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'ajouter_class' && nom_de_la_classe !== '' && le_colis11 !== null){
            try{
                document.getElementById( id ).classList.add( nom_de_la_classe );
                if(id === 'vv_bouton_connexion' && le_colis11){
                    try{
                        let tt=le_colis11.__xva.chp_nom_de_connexion_utilisateur;
                        if(le_colis11.chi_id_projet > 0){
                            tt+=' ' + le_colis11.chi_id_projet;
                        }
                    } catch {}
                }
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else{
            console.log( 'Aucune action pour la matrice\n' , 'background:yellow;color:yellow;' , mat );
            /*
              debugger
              this.ajoute_message({ __xst : __xer, __xme : 'Erreur de mise à jour du contenu ' + this.nl2()});
              this.affiche_les_messages();
              return {__xst:__xer};
            */
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_contenu1( mat , d , le_colis11 ){
        let l01=mat.length;
        let id='';
        let type_cible='';
        let xva='';
        let valeur_de_champ='';
        let valeur_de_style='';
        let nom_du_style='';
        let dimension='';
        let valeur_constante='';
        let nom_de_la_classe='';
        for( let k=d + 1 ; k < l01 ; k=mat[k][12] ){
            if(mat[k][1] === 'maj_hash' && mat[k][2] === 'f'){
                debugger;
                this.avec_maj_de_hash=__xsu;
            }else if(mat[k][1] === 'id' && mat[k][2] === 'f' && mat[k][8] === 1 && mat[k + 1][2] === 'c'){
                id=mat[k + 1][1];
            }else if(mat[k][1] === 'type_cible' && mat[k][2] === 'f' && mat[k][8] === 1 && mat[k + 1][2] === 'c'){
                type_cible=mat[k + 1][1];
            }else if(mat[k][1] === 'valeur' && mat[k][2] === 'f'){
                for( let l=k + 1 ; l < l01 ; l=mat[l][12] ){
                    if(mat[l][1] === '__xva' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        xva=mat[l + 1][1];
                    }else if(mat[l][1] === 'valeur_de_champ' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        valeur_de_champ=mat[l + 1][1];
                    }else if(mat[l][1] === 'valeur_de_style' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        valeur_de_style=mat[l + 1][1];
                    }else if(mat[l][1] === 'nom_du_style' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        nom_du_style=mat[l + 1][1];
                    }else if(mat[l][1] === 'nom_de_la_classe' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        nom_de_la_classe=mat[l + 1][1];
                    }else if(mat[l][1] === 'dimension' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        dimension=mat[l + 1][1];
                    }else if(mat[l][1] === 'valeur_constante' && mat[l][2] === 'f' && mat[l][8] === 1 && mat[l + 1][2] === 'c'){
                        valeur_constante=mat[l + 1][1];
                    }
                }
            }
        }
        if(this.avec_maj_de_hash === __xsu){
        }else if(id !== '' && type_cible === 'inner_html' && xva !== '' && le_colis11 !== null){
            try{
                this.maj_htm2( id , le_colis11.__xva[xva] );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'inner_html' && valeur_de_champ !== ''){
            try{
                this.maj_htm2( id , document.getElementById( valeur_de_champ ).value );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'libelle_html'){
            try{
                this.maj_htm2( id , valeur_constante );
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'valeur_constante'){
            try{
                document.getElementById( id ).value=valeur_constante;
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'style' && valeur_de_champ !== ''){
            try{
                document.getElementById( id ).style[nom_du_style]=document.getElementById( valeur_de_champ ).value + dimension;
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'style' && valeur_de_style !== ''){
            try{
                document.getElementById( id ).style[nom_du_style]=valeur_de_style;
            }catch(e){
                console.log( '%cla zone ' + id + ' n\'a pa élé trouvée' , 'background:yellow;' );
                /*
                  this.ajoute_message({ __xst : __xer, __xme : 'Erreur de mise à jour du contenu ' + this.nl2(e)});
                  this.affiche_les_messages();
                  return {__xst:__xer};
                */
            }
        }else if(id !== '' && type_cible === 'supprimer_class' && nom_de_la_classe !== '' && le_colis11 !== null){
            try{
                document.getElementById( id ).classList.remove( nom_de_la_classe );
                if(id === 'vv_bouton_connexion'){
                    try{
                        document.getElementById( id ).title='';
                    } catch {}
                }
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else if(id !== '' && type_cible === 'ajouter_class' && nom_de_la_classe !== '' && le_colis11 !== null){
            try{
                document.getElementById( id ).classList.add( nom_de_la_classe );
                if(id === 'vv_bouton_connexion' && le_colis11){
                    try{
                        let tt=le_colis11.__xva.chp_nom_de_connexion_utilisateur;
                        if(le_colis11.chi_id_projet > 0){
                            tt+=' ' + le_colis11.chi_id_projet;
                        }
                        document.getElementById( id ).title=tt;
                    } catch {}
                }
            }catch(e){
                this.ajoute_message( {"__xst" : __xer ,"__xme" : 'Erreur de mise à jour du contenu ' + this.nl2( e )} );
                this.affiche_les_messages();
                return({"__xst" : __xer ,"__xme" : this.nl2( e )});
            }
        }else{
            console.log( 'Aucune action pour la matrice\n' , 'background:yellow;color:yellow;' , mat );
            /*
              debugger
              this.ajoute_message({ __xst : __xer, __xme : 'Erreur de mise à jour du contenu ' + this.nl2()});
              this.affiche_les_messages();
              return {__xst:__xer};
            */
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    exemple_de_message( mat , d ){
        let numero=0;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'numero' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                numero=parseInt( mat[i + 1][1] , 10 );
            }
        }
        numero=numero >= 0 && numero <= 4 ? ( numero ) : ( 0 );
        this.ajoute_message( {"__xst" : numero ,"__xme" : 'exemple de message ' + numero + ' ' + parseInt( performance.now() , 10 )} );
        this.affiche_les_messages();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    rendu_lst_grandeur1( chi_id_bdd , chi_id_grandeur ){
        let lst='';
        try{
            if(this.est_num( chi_id_grandeur )){
                if(this.__liste_des_grandeurs[chi_id_bdd][chi_id_grandeur].__couleur_fond
                       && this.__liste_des_grandeurs[chi_id_bdd][chi_id_grandeur].__couleur_fond !== ''
                ){
                    lst+='<div style="display:inline-block;';
                    lst+='color:' + this.__liste_des_grandeurs[chi_id_bdd][chi_id_grandeur].__couleur_texte + ';';
                    lst+='background:' + this.__liste_des_grandeurs[chi_id_bdd][chi_id_grandeur].__couleur_fond + ';';
                    lst+='">' + this.__liste_des_grandeurs[chi_id_bdd][chi_id_grandeur].__cle + '</div> ';
                }else{
                    lst+='<div style="display:inline-block;">' + this.__liste_des_grandeurs[chi_id_bdd][chi_id_grandeur].__cle + '</div>';
                }
            }else{
                lst+='<div style="display:inline-block;"></div>';
            }
        }catch(e){
            console.log( '%c erreur sur chi_id_grandeur=' + chi_id_grandeur , 'background:red;color:yellow;' );
            lst='<span class="yy__0" style="font-size:1.3em;">Erreur</span>';
        }
        return lst;
    }
    /*
      =============================================================================================================
    */
    affiche_page_d_accueil( mat , d , le_colis11 ){
        let l01=mat.length;
        let t='';
        let tri_affiche=false;
        let un_menu_active=false;
        /* t+='<input type="text" style="margin:10px;"/>'; */
        t+='<h1>Accueil</h1>';
        t+='<div style="text-align:center;border:1px red solid;margin:0 auto;width:fit-content;height:' + (2 * this.css_dimensions.t_border + this.css_dimensions.t_police) + 'px;">';
        t+='bienvenue';
        t+='</div>';
        t+='<div style="margin-top:20px;">';
        for(let i in this.les_svg){
            t+='<div title="' + i + '" style="margin-left:3px;border:1px red solid;display:inline-block;width:' + (1.5 * this.css_dimensions.t_police) + 'px;height:' + (1.5 * this.css_dimensions.t_police) + 'px;">' + this.les_svg[i] + '</div>';
        }
        t+='</div>\r\n';
        t+='<div>\r\n';
        for( let i=0 ; i < this.stockage_local['parametres']['--bidon'].valeur ; i++ ){
            t+='<span>&nbsp;bidon=' + (i + 1) + '</span><br />';
            if(true && i === 30){
                for( let j=0 ; j <= 4 ; j++ ){
                    t+='<button class="yy_b1 yy__' + j + '"  rev_clic1="m1(n1(' + this.moi + '),f1(exemple_de_message(numero(' + j + '))))" title="exemple de message">exemple de message ' + j + '</button>';
                }
                t+='<br />';
            }
            if(false && i === 8){
                tri_affiche=true;
                t+='<div  style="display:flex;">';
                t+=' <div style="margin : 0 auto 0 auto;">';
                t+='   <ul id="vv_tri_bidon1">';
                t+='      <li>pouvez</li>';
                t+='      <li>vous</li>';
                t+='      <li>hiérarchiser</li>';
                t+='      <li>cette</li>';
                t+='      <li>liste</li>';
                t+='      <li>qui</li>';
                t+='      <li>contient</li>';
                t+='      <li>beaucoup</li>';
                t+='      <li>d\'éléments</li>';
                t+='      <li>?</li>';
                t+='   </ul>';
                t+=' </div>';
                t+=' <div style="margin : 0 auto 0 auto;">';
                t+='   <ul id="vv_tri_bidon2">';
                t+='      <li>vous</li>';
                t+='      <li>pouvez</li>';
                t+='      <li>hiérarchiser</li>';
                t+='      <li>cette</li>';
                t+='      <li>liste</li>';
                t+='      <li>qui</li>';
                t+='      <li>contient</li>';
                t+='      <li>beaucoup</li>';
                t+='      <li>d\'éléments</li>';
                t+='      <li>?</li>';
                t+='   </ul>';
                t+=' </div>';
                t+='</div>';
            }
            /* ici un exemple de sous menu */
            if(false && i === 8){
                un_menu_active=true;
                t+='<div style="display:flex;">';
                /*
                  
                */
                t+='<ul data-rev_menu="1" id="vv_menu_bidon1" style="display:none;">';
                t+=' <li>';
                t+='  <div data-separateur="0" data-libelle_noeud_menu1="0">un menu dans la page</div>';
                t+='  <ul>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="m1(n1(__ig1),f1(affiche_page_d_accueil()))" title="accueil">accueil</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="m1(n1(taches1),f1(entree_module(T0_che_priorite_tache2(\'\'))))" title="liste des taches">taches 1</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="pm1(m1(n1(dossiers1),f1(liste1())))" title="liste des dossiers">dossiers 1</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="m1(n1(x_ecran_rev_vers_js1),f1(entree_module()))" title="convertion de js">convertion de js</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="m1(n1(__ig1),f1(affiche_page_d_accueil()))" title="accueil">accueil 1</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="m1(n1(projets1),f1(entree_module()))" title="liste des projets">projets 1</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     <button class="yy_b1"  rev_clic1="m1(n1(x_ecran_coordonnees1),f1(entree_module()))" title="mes coordonnées">mes coordonnées</button>';
                t+='   </li>';
                t+='   <li>';
                t+='     bla';
                t+='     <ul>';
                t+='       <li>';
                t+='         <button class="yy_b1"  rev_clic1="m1(n1(projets1),f1(entree_module()))" title="liste des projets">projets 11</button>';
                t+='       </li>';
                t+='       <li>';
                t+='         <button class="yy_b1"  rev_clic1="m1(n1(__ig1),f1(affiche_page_d_accueil()))" title="accueil">accueil 11</button>';
                t+='       </li>';
                t+='     </ul>';
                t+='   </li>';
                t+='  </ul>';
                t+=' </li>';
                t+='</ul>';
                /*
                  
                */
                t+='<ul data-rev_menu="1" id="vv_menu_bidon2" style="display:none;">';
                t+=' <li>';
                t+='  <div data-separateur="0" data-libelle_noeud_menu1="0">un autre menu</div>';
                t+='  <ul>';
                t+='   <li><button class="yy_b1"  rev_clic1="m1(n1(__ig1),f1(affiche_page_d_accueil()))" title="accueil">accueil 2</button></li>';
                t+='   <li><button class="yy_b1"  rev_clic1="m1(n1(projets1),f1(entree_module()))" title="liste des projets">projets 2</button></li>';
                t+='   <li><button class="yy_b1"  rev_clic1="m1(n1(taches1),f1(entree_module(T0_che_priorite_tache2(99))))" title="liste des taches">taches 2</button></li>';
                t+='  </ul>';
                t+=' </li>';
                t+='</ul>';
                /*
                  
                */
                t+='</div>';
            }
        }
        t+='</div>\r\n';
        this.maj_contenu_principal( t );
        if(tri_affiche === true){
            let options={
                "hauteur_max_en_vh" : /* entre 20 et 80 */20 ,
                "largeur_max" : /* 'calc(100% - 50px)', */'340px' ,
                "afficher_le_bouton_supprimer" : 0 ,
                "class_du_bouton_supprimer" : 'yy_b1 yy__0' ,
                "arborescent" : 1 ,
                "class_du_bouton_deplacer" : 'yy_b1' ,
                "boutons_du_menu" : [] ,
                "class_du_bouton_menu" : 'yy_b1' ,
                "class_du_bouton_replier" : 'yy_b1 yy__2'
            };
            options['afficher_le_bouton_editer']=0;
            options['class_du_bouton_editer']='yy_b1 yy__xif';
            import( './f0?n0=_tri_arbre1_c.js&__version=' + this.__version ).then( ( le_module ) => {
                    let aa=new le_module['_tri_arbre1']( this );
                    aa.construire_arbre( 'vv_tri_bidon1' , options );
                    let bb=new le_module['_tri_arbre1']( this );
                    bb.construire_arbre( 'vv_tri_bidon2' , options );
            } );
        }
        if(un_menu_active === true){
            let lst=document.querySelectorAll( "[data-rev_menu]" );
            for( let i=0 ; i < lst.length ; i++ ){
                if(!lst[i].getAttribute( 'data-rev_event' )){
                    lst[i].setAttribute( "data-rev_event" , "1" );
                    /* console.log('traite menu de ', lst[i] ) */
                    this.traite_menu( lst[i] );
                }
            }
        }
        this.activer_menu( '-1' );
        this.maj_hash( mat , 0 );
        this.date_derniere_navigation=performance.now();
        this.maj_title_htm1( 'accueil' );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    recupere_liste_initiale( mat , d , that ){
        that.fonction_liste='liste1';
        let aa=sessionStorage.getItem( this.cle_lst0 + '_' + that.moi + '_' + that.fonction_liste );
        if(aa !== null){
            let jso=JSON.parse( aa );
            for(let i in that.tableau_des_filtres[that.fonction_liste]){
                that.filtres[that.fonction_liste][i]=jso[i]??that.tableau_des_filtres[that.fonction_liste][i].défaut;
            }
        }
        if(mat !== null && mat[d][8] > 0){
            let l01=mat.length;
            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
                if(mat[i][1] === 'raz_filtres1' && mat[i][2] === 'f' && mat[i][8] === 0){
                    for(let j in that.filtres[that.fonction_liste]){
                        that.filtres[that.fonction_liste][j]='';
                    }
                }
            }
            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
                if(mat[i][1] === '*' && mat[i][2] === 'f'){
                    console.log( '%c pourquoi passe-t-on par là ?' , 'background:red;color:yellow;' );
                    debugger;
                    for(let j in that.filtres[that.fonction_liste]){
                        that.filtres[that.fonction_liste][j]='';
                    }
                }
            }
            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
                if(mat[i][1] === '*' && mat[i][2] === 'f'){
                }else if(mat[i][2] === 'f'
                       && that.filtres[that.fonction_liste].hasOwnProperty( mat[i][1] )
                       && mat[i][8] === 1
                       && mat[i + 1][2] === 'c'
                ){
                    that.filtres[that.fonction_liste][mat[i][1]]=mat[i + 1][1];
                }
            }
        }
        let __fo1={};
        __fo1[that.fonction_liste]=that.filtres[that.fonction_liste];
        this.envoyer_un_colis_au_worker( {
                "__xac" : 'pm1(m1(n1(' + that.moi + '),f1(' + that.fonction_liste + '())))' ,
                "__xva" : {"__fo1" : __fo1 ,"__co1" : that.fonction_liste}
            } );
    }
    /*
      =============================================================================================================
      pour data-rev_menu
    */
    traite_menu( elt ){
        let options1={
            "hauteur_max_en_vh" : 80 ,
            "disposition_verticale" : 0 ,
            "border_zone_principale" : '0px yellow inset' ,
            "border_element_racine" : '0px blue outset' ,
            "border_element_sous_menu" : '0px var(--c_coul_fond4) solid' ,
            "border_bloc_sous_menu" : '1px solid var(--c_coul_fond4)' ,
            "background_color" : 'var(--c_coul_fond1)' ,
            "class_du_bouton_replier" : 'yy_b1'
        };
        /* var menu1=new __navigation1( elt.id , options1 ); */
        /* let menu1=null; */
        import( '/f0?n0=__navigation1_c.js&__version=' + this.__version ).then( ( m ) => {
                let menu1=new m['__navigation1']( elt.id , options1 , this );
        } );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    redirection1( rev , données=null ){
        let obj1=this.__rev1.rev_tm( rev );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : this.nl2()} );
            this.affiche_les_messages();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        this.__xac( obj1.__xva , 0 , données );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    executer1( rev_txt , données=null , evenement ){
        this.__decallage_page_avant_envoi=parseInt( document.documentElement.scrollTop , 10 );
        let obj1=this.__rev1.rev_tm( rev_txt );
        if(obj1.__xst !== __xsu){
            this.ajoute_message( {"__xst" : __xer ,"__xme" : this.nl2()} );
            this.affiche_les_messages();
            return({"__xst" : __xer ,"__xme" : this.nl2()});
        }
        this.date_derniere_navigation=performance.now();
        this.#redirecting=true;
        this.__xac( obj1.__xva , 0 , données , evenement );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    arrayBufferToArray( buffer , TypedArrayConstructor=Uint8Array ){
        if(!(buffer instanceof ArrayBuffer)){
            throw new TypeError( "Expected an ArrayBuffer" );
        }
        if( typeof TypedArrayConstructor !== "function"){
            throw new TypeError( "Expected a valid TypedArray constructor" );
        }
        return(Array.from( new TypedArrayConstructor( buffer ) ));
    }
    /*
      =============================================================================================================
    */
    maj_menu( mat , d , le_colis11 ){
        let les_menu1='';
        if(le_colis11 && le_colis11.hasOwnProperty( '__xva' ) && le_colis11.__xva.hasOwnProperty( 'les_menu1' )){
            if( typeof le_colis11.__xva.les_menu1 === 'object'){
                les_menu1+='Les menus ne sont pas définis 1';
            }else if( typeof le_colis11.__xva.les_menu1 === 'string'){
                les_menu1+=le_colis11.__xva.les_menu1;
                if(le_colis11.__xva.hasOwnProperty( '__liste_des_autorisations1' )){
                    this.__liste_des_autorisations1=le_colis11.__xva.__liste_des_autorisations1;
                }
            }else{
                les_menu1+='Les menus ne sont pas définis 2';
            }
        }
        if(le_colis11.__xva.chi_id_utilisateur !== 0){
            document.getElementById( 'vv_bouton_connexion' ).classList.remove( 'yy__1' );
            document.getElementById( 'vv_bouton_connexion' ).classList.add( 'yy__0' );
        }else{
            document.getElementById( 'vv_bouton_connexion' ).classList.remove( 'yy__0' );
            document.getElementById( 'vv_bouton_connexion' ).classList.add( 'yy__1' );
        }
        this.maj_htm2( 'vv_nav_centre' , les_menu1 );
        /*  */
        let lst=document.querySelectorAll( "[data-rev_menu]" );
        for( let i=0 ; i < lst.length ; i++ ){
            if(!lst[i].getAttribute( 'data-rev_event' )){
                lst[i].setAttribute( "data-rev_event" , "1" );
                /* console.log('traite menu de ', lst[i] ) */
                let options1={
                    "hauteur_max_en_vh" : 80 ,
                    "disposition_verticale" : 0 ,
                    "border_zone_principale" : '0px yellow inset' ,
                    "border_element_racine" : '0px blue outset' ,
                    "border_element_sous_menu" : '0px var(--c_coul_fond4) solid' ,
                    "border_bloc_sous_menu" : '1px solid var(--c_coul_fond4)' ,
                    "background_color" : 'var(--c_coul_fond1)' ,
                    "class_du_bouton_replier" : 'yy_b1'
                };
                /* var menu1=new __navigation1( elt.id , options1 ); */
                /* let menu1=null; */
                import( '/f0?n0=__navigation1_c.js&__version=' + this.__version ).then( ( m ) => {
                        let menu1=new m['__navigation1']( lst[i].id , options1 , this );
                } );
            }
        }
        this.maj_fav_icone( le_colis11._CA_ , le_colis11.chi_id_projet );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprime_l_exposant( num ){
        if(num === null || num === undefined || num === ''){
            throw new Error( "Invalid input: value is null, undefined, or empty." );
        }
        /* Convert to string to handle both number and string inputs */
        let str=String( num );
        /* If it's not in exponential notation, return as is */
        if(!/e/i.test( str )){
            return str;
        }
        /* Split into coefficient and exponent */
        const [coeff,exp]=str.toLowerCase().split( 'e' );
        const exponent=parseInt( exp , 10 );
        /* Handle positive exponent */
        if(exponent > 0){
            let [intPart,fracPart='']=coeff.split( '.' );
            fracPart=fracPart.padEnd( exponent , '0' );
            return(intPart + fracPart.slice( 0 , exponent ) + (fracPart.slice( exponent ) || ''));
        }else{
            /* Handle negative exponent */
            let [intPart,fracPart='']=coeff.split( '.' );
            const zeros='0'.repeat( Math.abs( exponent ) - 1 );
            return('0.' + zeros + intPart + fracPart);
        }
    }
    /*
      =============================================================================================================
    */
    utf8ToAscii( input ){
        if( typeof input !== "string"){
            throw new TypeError( "Input must be a string" );
        }
        /* Normalize to NFD form and remove diacritics */
        /* Split letters and diacritics */
        /* Remove diacritical marks */
        /* Replace remaining non-ASCII with space */
        if(input === ''){
            return input;
        }
        if(this.est_num( input )){
            return(this.supprime_l_exposant( input ).replace( /[^a-zA-Z0-9]+/g , ' ' ).trim());
        }
        let ret='';
        if(false && this.__deverminage >= 2){
            console.log( 'en entree : input=' + input );
            ret=input.normalize( "NFD" );
            console.log( 'ret normalize : ret=' + ret );
            ret=ret.replace( /[\u0300-\u036f]/g , "" );
            console.log( 'ret replace1 : ret=' + ret );
            ret=ret.replace( /[^\x00-\x7F]/g , " " );
            console.log( 'ret replace2 : ret=' + ret );
            ret=ret.replace( /[^a-zA-Z0-9]+/g , ' ' );
            ret=ret.trim();
            console.log( 'ret final : ret="' + ret + '"' );
        }else{
            ret=input.normalize( "NFD" ).replace( /[\u0300-\u036f]/g , "" ).replace( /[^\x00-\x7F]/g , " " ).replace( /[^a-zA-Z0-9]+/g , ' ' ).trim();
        }
        return ret;
    }
    /*
      =============================================================================================================
    */
    connexion_socket_etablie( mat , d ){
        this.#nombre_de_tentatives_de_reconnexion_au_websocket=0;
        this.maj_htm2( 'vv_info_connexion' , this.les_svg.rond_vert1 );
        const lst=document.querySelectorAll( '.yy__bidon_reconnexion1' );
        if(lst.length > 0){
            for( let i=lst.length - 1 ; i >= 0 ; i-- ){
                lst[i].parentNode.remove();
            }
            this.ajoute_message( {"__xst" : __xsu ,"__xme" : 'reconnexion effectuée :-)'} );
            this.affiche_les_messages();
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    maj_fav_icone( _CA_ , chi_id_projet ){
        if(_CA_ === 1){
            let bb=document.getElementById( 'vv_icon1' );
            if(bb){
                let contenu='';
                contenu+='data:image/svg+xml,';
                contenu+='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100">';
                contenu+='<rect x="-50" y="-50" width="100" height="100" fill="bisque" />';
                contenu+='<text x="-30.5" y="40.5" style="font-size:106;stroke-width:4;stroke:red;fill:red;font-family:Verdana;">' + chi_id_projet + '</text>';
                contenu+='</svg>';
                try{
                    bb.href=contenu;
                } catch {}
            }
        }
    }
    /*
      =============================================================================================================
    */
    recharger_la_page( mat , d ){
        location.reload();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    retablir_la_connexion_au_ws( mat , d , le_message=null ){
        if(le_message === null){
            let message_a_envoyer={
                "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(retablir_la_connexion_au_ws())))' ,
                "__xva" : {
                    "__version" : this.__version ,
                    "__le_port" : this.__le_port ,
                    "__le_serveur" : this.__le_serveur ,
                    "__href" : decodeURIComponent( window.location.href ) ,
                    "__hash" : decodeURIComponent( window.location.hash )
                }
            };
            this.envoyer_un_colis_au_worker( message_a_envoyer );
        }else{
            /*
              c'est le retour du serveur
            */
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    connexion_au_websocket_fermee( mat , d ){
        this.#nombre_de_tentatives_de_reconnexion_au_websocket++;
        if(this.#nombre_de_tentatives_de_reconnexion_au_websocket > 2){
            let tt='';
            tt+='<h2 class="yy__0" style="margin-top:5em;min-height:3em;padding:1em;text-shadow:none;line-height:1.5em;">la connexion au site distant n\'a pas pu être rétablie !</h2>';
            tt+='<div style="text-align:center;font-size:1.3rem;line-height:1.3em;"> cliquez là : ';
            tt+=' <button class="yy__bcar1 yy__1 yy_svg1" style="min-height: 2em;min-width: 2em;" title="rechargez la page"  rev_clic1="m1(n1(__ig1),f1(recharger_la_page()))">' + this.les_svg.recharger_la_page + '</button>';
            tt+=' pour recharger la page ou bien appuyez sur la touche <b>F5</b>';
            tt+='</div>';
            this.fermer_la_sous_fenetre();
            this.maj_contenu_principal( tt );
            try{
                this.maj_htm2( 'vv_nav' , '' );
            } catch {}
            return({"__xst" : __xsu});
        }else{
            let tt='tentatuve de reconnexion en cours, surveillez le rond ';
            tt+='<div class="yy__bcar1 yy__bidon_reconnexion1">' + this.les_svg.rond_rouge1 + '</div>';
            tt+='<div class="yy__bcar1 yy__bidon_reconnexion2">' + this.les_svg.rond_vert1 + '</div>';
            tt+='en bas à droite de la page ';
            this.ajoute_message( {"__xst" : __xal ,"__xme" : tt} );
            this.fermer_la_sous_fenetre();
            this.affiche_les_messages();
            this.maj_htm2( 'vv_info_connexion' , this.les_svg.rond_rouge1 );
            setTimeout( () => {
                    this.retablir_la_connexion_au_ws();
                } , 1000 );
            return({"__xst" : __xsu});
        }
    }
    /*
      =============================================================================================================
    */
    __action_interactive1(){
        let __xac='m1(n1(' + arguments[0][0] + '),f1(' + arguments[0][1] + '(';
        let lst='';
        for( let i=2 ; i < arguments[0].length ; i++ ){
            lst+=',' + arguments[0][i];
        }
        if(lst !== ''){
            lst=lst.substr( 1 );
        }
        __xac+=lst + ')))';
        /* console.log('__xac=',__xac); */
        this.executer1( __xac );
    }
    /*
      =============================================================================================================
    */
}
__ig0=new __ig1( __version , __le_port , __le_serveur , _CA_ );