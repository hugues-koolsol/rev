import {_developpement1} from '/f0?n0=_developpement1_c.js';
import {w_rev_vers_js1} from './f0?n0=w_rev_vers_js1_.js';
import {w_ast_js_vers_rev1} from './f0?n0=w_ast_js_vers_rev1_.js';
/*
  enrichir_objet_base
  générer_les_programmes
*/
class x_ecran_generer_programmes1{
    /*
      ref_select=146
      ref_insert=147
      ref_delete=149
      ref_update=148
      ref_liste_ecran=145
    */
    moi='x_ecran_generer_programmes1';
    #liste_des_types_de_requetes={
         /*  */
        "liste_ecran" : false ,
        "select" : false ,
        "insert" : false ,
        "update" : false ,
        "delete" : false
    };
    #chp_rev_travail_basedd=null;
    #nom_de_la_table=null;
    #nom_ref=null;
    /* u tilisateurs */
    /* #chemin_module1=null; */
    #nom_de_la_classe_générée1=null;
    #nom_de_la_classe_générée2=null;
    /* c_u tilisateurs1 */
    #mat=null;
    #obj_bdd={};
    #obj_table={};
    #liste_de_tables_liste_ecran=[];
    #les_bases={};
    #_developpement1=null;
    __ig1=null;
    chi_id_projet=0;
    #dependances={};
    #rev_extrait_mat=null;
    #objet_conversion_rev_vers_js=null;
    #objet_conversionw_ast_js_vers_rev1=null;
    #liste_des_liens_dejà_definis={};
    #liste_des_liens_dejà_definis_pour_affichage={};
    #liste_des_methodes_desextraits={};
    #src_serveur_verouille1=0;
    #src_client_verouille1=0;
    client_cht_import_module_rev_source=null;
    serveur_cht_import_module_rev_source=null;
    /*
      =============================================================================================================
    */
    constructor( mat , d , __ig1 ){
        this.__ig1=__ig1;
        this.__ig1.charger_script_dynamique( '/f0?n0=bibliotheques_externes/acorn1_c.js' );
        /* this.#chemin_module1=obj_init.chemin_module1; */
        /* debugger; */
        /* console.log( 'ici' ); */
        this.#_developpement1=new _developpement1( [] , 0 , this.__ig1 );
        this.#objet_conversion_rev_vers_js=new w_rev_vers_js1( '#objet_conversion_rev_vers_js' , this.__ig1 );
        this.#objet_conversionw_ast_js_vers_rev1=new w_ast_js_vers_rev1( '#objet_conversionw_ast_js_vers_rev1_' , this.__ig1 );
        this.__ig1.charger_script_dynamique( '/f0?n0=bibliotheques_externes/acorn1_c.js' );
    }
    /*
      =============================================================================================================
    */
    recupere_elements_pour_générer_les_programmes1_clic( mat , d ){
        let obj_clic={
            "masquer_le_bouton_ajouter_et_retour" : document.getElementById( 'masquer_le_bouton_ajouter_et_retour' ).checked ? ( 1 ) : ( 0 ) ,
            "masquer_le_bouton_ajouter_seulement" : document.getElementById( 'masquer_le_bouton_ajouter_seulement' ).checked ? ( 1 ) : ( 0 ) ,
            "masquer_le_bouton_modifier_et_retour" : document.getElementById( 'masquer_le_bouton_modifier_et_retour' ).checked ? ( 1 ) : ( 0 ) ,
            "masquer_le_bouton_modifier1" : document.getElementById( 'masquer_le_bouton_modifier1' ).checked ? ( 1 ) : ( 0 ) ,
            "sans_bouton_dupliquer1" : document.getElementById( 'sans_bouton_dupliquer1' ).checked ? ( 1 ) : ( 0 ) ,
            "pour_sous_liste_uniquement" : document.getElementById( 'pour_sous_liste_uniquement' ).checked ? ( 1 ) : ( 0 ) ,
            "est_une_grandeur" : document.getElementById( 'est_une_grandeur' ).checked ? ( 1 ) : ( 0 ) ,
            "sans_sous_liste2" : 1 ,
             /* document.getElementById( 'sans_sous_liste2' ).checked ? ( 1 ) : ( 0 ) , */
            "avec_page_voir1" : document.getElementById( 'avec_page_voir1' ).checked ? ( 1 ) : ( 0 ) ,
            "avec_creer_et_dupliquer1" : document.getElementById( 'avec_creer_et_dupliquer1' ).checked ? ( 1 ) : ( 0 ) ,
            "ref_liste_ecran" : document.getElementById( 'reference_requete_liste_ecran' ).value === '' ?
              ( 
                0
              ) : ( 
                parseInt( document.getElementById( 'reference_requete_liste_ecran' ).value , 10 )
              ) ,
            "ref_select" : document.getElementById( 'reference_requete_select' ).value === '' ?
              ( 
                0
              ) : ( 
                parseInt( document.getElementById( 'reference_requete_select' ).value , 10 )
              ) ,
            "ref_insert" : document.getElementById( 'reference_requete_insert' ).value === '' ?
              ( 
                0
              ) : ( 
                parseInt( document.getElementById( 'reference_requete_insert' ).value , 10 )
              ) ,
            "ref_update" : document.getElementById( 'reference_requete_update' ).value === '' ?
              ( 
                0
              ) : ( 
                parseInt( document.getElementById( 'reference_requete_update' ).value , 10 )
              ) ,
            "ref_delete" : document.getElementById( 'reference_requete_delete' ).value === '' ?
              ( 
                0
              ) : ( 
                parseInt( document.getElementById( 'reference_requete_delete' ).value , 10 )
              ) ,
            "puiser_avec" : document.getElementById( 'puiser_avec' ).value === '' ?
              ( 
                2
              ) : ( 
                parseInt( document.getElementById( 'puiser_avec' ).value , 10 )
              )
        };
        return(this.recupere_elements_pour_générer_les_programmes( [] , 0 , null , obj_clic ));
    }
    /*
      =============================================================================================================
    */
    recupere_elements_pour_générer_les_programmes( mat , d , le_colis=null , obj_clic={} ){
        if(le_colis === null){
            /*
              envoie du colis
            */
            this.#rev_extrait_mat=null;
            let chi_id_basedd_de_reference=parseInt( document.getElementById( 'vv_les_bases' ).value , 10 );
            let table_de_reference=document.getElementById( 'vv_les_tables' ).value;
            let indice_de_la_classe=document.getElementById( 'vv_indice_de_la_classe' ).value;
            let obj={
                "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(recupere_elements_pour_générer_les_programmes())))' ,
                "__xva" : {
                     /*  */
                    "chi_id_basedd_de_reference" : chi_id_basedd_de_reference ,
                    "table_de_reference" : table_de_reference ,
                    "indice_de_la_classe" : indice_de_la_classe ,
                    "obj_clic" : obj_clic
                }
            };
            this.__ig1.envoyer_un_colis_au_worker( obj );
            return({"__xst" : __xsu});
        }else{
            this.client_cht_import_module_rev_source=null;
            this.serveur_cht_import_module_rev_source=null;
            /*
              réception du colis contenant les extraits
            */
            this.#liste_des_methodes_desextraits={};
            if(le_colis.__xva.rev_extrait !== null){
                for(let j in le_colis.__xva.rev_extrait){
                    if(le_colis.__xva.rev_extrait[j] !== null){
                        let objs=this.__ig1.__rev1.rev_tm( le_colis.__xva.rev_extrait[j] );
                        if(objs.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : 'erreur de convertion du extrait serveur'});
                        }
                        if(this.#rev_extrait_mat === null){
                            this.#rev_extrait_mat={};
                        }
                        this.#rev_extrait_mat[j]=objs.__xva;
                        let mat2=objs.__xva;
                        let l02=mat2.length;
                        for( let k=1 ; k < l02 ; k=mat2[k][12] ){
                            if(mat2[k][1] === 'definition_de_classe' && mat2[k][2] === 'f'){
                                for( let l=k + 1 ; l < l02 ; l=mat2[l][12] ){
                                    if(mat2[l][1] === 'contenu' && mat2[l][2] === 'f'){
                                        for( let m=l + 1 ; m < l02 ; m=mat2[m][12] ){
                                            if(mat2[m][1] === 'méthode' && mat2[m][2] === 'f'){
                                                for( let n=m + 1 ; n < l02 ; n=mat2[n][12] ){
                                                    if(mat2[n][1] === 'definition' && mat2[n][2] === 'f'){
                                                        for( let o=n + 1 ; o < l02 ; o=mat2[o][12] ){
                                                            if(mat2[o][1] === 'nom' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                                                /*  */
                                                                let nom_méthode=mat2[o + 1][1];
                                                                if(!this.#liste_des_methodes_desextraits.hasOwnProperty( j )){
                                                                    this.#liste_des_methodes_desextraits[j]={};
                                                                }
                                                                this.#liste_des_methodes_desextraits[j][nom_méthode]={"nom_méthode" : nom_méthode ,"position_dans_rev" : m};
                                                                /*  */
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
                    }
                }
            }
            if(le_colis.__xva.le_source_n_existe_pas === false){
                if(le_colis.__xva.tab_ref !== null){
                    for(let i in le_colis.__xva.tab_ref){
                        if(i.substr( 0 , 4 ) === 'ref_'){
                            let nom_de_zone_select=i.replace( /ref_/ , 'reference_requete_' );
                            let nom_de_zone_requete=i.replace( /ref_/ , 'libelle_de_la_requete_' );
                            if(le_colis.__xva.tab_ref[i] > 0){
                                document.getElementById( nom_de_zone_select ).value=le_colis.__xva.tab_ref[i];
                                document.getElementById( nom_de_zone_requete ).innerHTML=this.__ig1.__liste_des_sql[le_colis.__xva.tab_ref[i]].cht_sql_requete;
                            }else{
                                document.getElementById( nom_de_zone_select ).value='';
                                document.getElementById( nom_de_zone_requete ).innerHTML='';
                            }
                        }else if(i === 'pour_sous_liste_uniquement'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'pour_sous_liste_uniquement' ).checked=false;
                            }else{
                                document.getElementById( 'pour_sous_liste_uniquement' ).checked=true;
                            }
                        }else if(i === 'masquer_le_bouton_ajouter_et_retour'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'masquer_le_bouton_ajouter_et_retour' ).checked=false;
                            }else{
                                document.getElementById( 'masquer_le_bouton_ajouter_et_retour' ).checked=true;
                            }
                        }else if(i === 'masquer_le_bouton_ajouter_seulement'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'masquer_le_bouton_ajouter_seulement' ).checked=false;
                            }else{
                                document.getElementById( 'masquer_le_bouton_ajouter_seulement' ).checked=true;
                            }
                        }else if(i === 'masquer_le_bouton_modifier_et_retour'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'masquer_le_bouton_modifier_et_retour' ).checked=false;
                            }else{
                                document.getElementById( 'masquer_le_bouton_modifier_et_retour' ).checked=true;
                            }
                        }else if(i === 'masquer_le_bouton_modifier1'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'masquer_le_bouton_modifier1' ).checked=false;
                            }else{
                                document.getElementById( 'masquer_le_bouton_modifier1' ).checked=true;
                            }
                        }else if(i === 'sans_bouton_dupliquer1'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'sans_bouton_dupliquer1' ).checked=false;
                            }else{
                                document.getElementById( 'sans_bouton_dupliquer1' ).checked=true;
                            }
                        }else if(i === 'est_une_grandeur'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'est_une_grandeur' ).checked=false;
                            }else{
                                document.getElementById( 'est_une_grandeur' ).checked=true;
                            }
                            /*
                              }else if(i === 'sans_sous_liste2'){
                              if(le_colis.__xva.tab_ref[i] === 0){
                              document.getElementById( 'sans_sous_liste2' ).checked=false;
                              }else{
                              document.getElementById( 'sans_sous_liste2' ).checked=true;
                              }
                            */
                        }else if(i === 'avec_page_voir1'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'avec_page_voir1' ).checked=false;
                            }else{
                                document.getElementById( 'avec_page_voir1' ).checked=true;
                            }
                        }else if(i === 'avec_creer_et_dupliquer1'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'avec_creer_et_dupliquer1' ).checked=false;
                            }else{
                                document.getElementById( 'avec_creer_et_dupliquer1' ).checked=true;
                            }
                        }else if(i === 'src_serveur_verouille1'){
                            this.#src_serveur_verouille1=le_colis.__xva.tab_ref[i];
                            if(le_colis.__xva.tab_ref[i] === 0){
                                try{
                                    document.getElementById( 'vv_integrer_dans_les_sources_serveur2' ).style.visibility='visible';
                                } catch {}
                            }else{
                                try{
                                    document.getElementById( 'vv_integrer_dans_les_sources_serveur2' ).style.visibility='hidden';
                                } catch {}
                            }
                        }else if(i === 'src_client_verouille1'){
                            this.#src_client_verouille1=le_colis.__xva.tab_ref[i];
                            if(le_colis.__xva.tab_ref[i] === 0){
                                try{
                                    document.getElementById( 'vv_integrer_dans_les_sources_client1' ).style.visibility='visible';
                                } catch {}
                            }else{
                                try{
                                    document.getElementById( 'vv_integrer_dans_les_sources_client1' ).style.visibility='hidden';
                                } catch {}
                            }
                        }else if(i === 'puiser_avec'){
                            if(le_colis.__xva.tab_ref[i] === 0){
                                document.getElementById( 'puiser_avec' ).value=2;
                            }else{
                                document.getElementById( 'puiser_avec' ).value=parseInt( le_colis.__xva.tab_ref[i] , 10 );
                            }
                        }else if(i === 'client_cht_import_module_rev_source'){
                            this.client_cht_import_module_rev_source=le_colis.__xva.tab_ref[i];
                        }else if(i === 'serveur_cht_import_module_rev_source'){
                            this.serveur_cht_import_module_rev_source=le_colis.__xva.tab_ref[i];
                        }
                    }
                }
                this.#liste_des_liens_dejà_definis={};
                this.#liste_des_liens_dejà_definis_pour_affichage={};
                if(le_colis.__xva.tab_liens_parents.length > 0){
                    console.log( le_colis.__xva.tab_liens_parents );
                    let liens_trouves=false;
                    let a_convertir=le_colis.__xva.tab_liens_parents.join( ' ' );
                    /*
                      on supprime les commentaires
                    */
                    a_convertir=a_convertir.replace( /\/\*[\s\S]*?\*\//g , '' );
                    let obj1=this.__ig1.__rev1.rev_tm( a_convertir );
                    /* zone_references_liens_externes */
                    if(obj1.__xst === __xsu){
                        let mat1=obj1.__xva;
                        let l01=mat1.length;
                        for( let i=1 ; i < l01 ; i=mat1[i][12] ){
                            if(mat1[i][1] === 'lien_parent2'
                                   && mat1[i][2] === 'f'
                                   && mat1[i][8] >= 2
                                   && mat1[i + 1][2] === 'c'
                                   && mat1[i + 2][2] === 'c'
                            ){
                                this.#liste_des_liens_dejà_definis[mat1[i + 2][1]]=mat1[i + 1][1];
                                if(this.#liste_des_liens_dejà_definis_pour_affichage.hasOwnProperty( mat1[i + 1][1] )){
                                    if(this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]].hasOwnProperty( mat1[i + 2][1] )){
                                        this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]][mat1[i + 2][1]]++;
                                    }else{
                                        this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]][mat1[i + 2][1]]=1;
                                    }
                                }else{
                                    this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]]={};
                                    this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]][mat1[i + 2][1]]=1;
                                }
                                liens_trouves=true;
                            }else if(mat1[i][1] === 'lien_dans_objet1' && mat1[i][2] === 'f' && mat1[i][8] === 2){
                                this.#liste_des_liens_dejà_definis[mat1[i + 2][1]]=mat1[i + 1][1];
                                if(this.#liste_des_liens_dejà_definis_pour_affichage.hasOwnProperty( mat1[i + 1][1] )){
                                    if(this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]].hasOwnProperty( mat1[i + 2][1] )){
                                        this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]][mat1[i + 2][1]]++;
                                    }else{
                                        this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]][mat1[i + 2][1]]=1;
                                    }
                                }else{
                                    this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]]={};
                                    this.#liste_des_liens_dejà_definis_pour_affichage[mat1[i + 1][1]][mat1[i + 2][1]]=1;
                                }
                                liens_trouves=true;
                            }
                        }
                    }else{
                        console.log( '%cconvertion KO pour ' + a_convertir , 'background:red;color:yellow;' );
                    }
                    if(liens_trouves === true){
                        let o2='<table>';
                        for(let i in this.#liste_des_liens_dejà_definis_pour_affichage){
                            o2+='<tr>';
                            o2+='<td>';
                            o2+=i;
                            o2+='</td>';
                            o2+='<td>';
                            for(let j in this.#liste_des_liens_dejà_definis_pour_affichage[i]){
                                o2+=j + ' , ';
                            }
                            o2+='</td>';
                            o2+='</tr>';
                        }
                        o2+='</table>';
                        document.getElementById( 'zone_references_liens_externes' ).innerHTML=o2;
                    }
                    /* tab_liens_parents , zone_references_liens_externes */
                    console.log( 'this.#liste_des_liens_dejà_definis=' , this.#liste_des_liens_dejà_definis );
                }
            }
            return(this.générer_les_programmes());
        }
    }
    /*
      =============================================================================================================
    */
    liste_des_liens_parmis1( obj_champ ){
        let tt=obj_champ.genre_objet_du_champ.cht_parmis_genre;
        let obj1=this.__ig1.__rev1.rev_tm( tt , true );
        if(obj1.__xst !== __xsu){
            return({
                    "__xst" : __xer ,
                    "__xme" : "erreur de convertion de champ parmis pour le champ \"" + obj_champ.nom_du_champ + "\"" + this.__ig1.nl2()
                });
        }
        let tab=[];
        let mat1=obj1.__xva;
        let l01=mat1.length;
        for( let i=1 ; i < l01 ; i=mat1[i][12] ){
            if(mat1[i][2] === 'c' && mat1[i][8] === 0){
                let tt='';
                if(mat1[i][4] === 0){
                    tt=mat1[i][1];
                }else if(mat1[i][4] === 1){
                    tt=mat1[i][1].replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' );
                }else if(mat1[i][4] === 2){
                    tt=mat1[i][1].replace( /\\\\/g , '\\' ).replace( /\\`/g , '`' );
                }else if(mat1[i][4] === 3){
                    tt=mat1[i][1].replace( /\\\\/g , '\\' ).replace( /\\"/g , '"' );
                }else{
                    tt='';
                }
                tab.push( tt.replace( /\'/g , '&apos;' ).replace( /"/g , '&quot;' ).replace( /\\/g , '&#92;' ).replace( /`/g , '&#96;' ) );
            }
        }
        return({"__xst" : __xsu ,"__xva" : tab});
    }
    /*
      =============================================================================================================
    */
    obtenir_les_libelles_de_parent_de( obj_champ , les_jointures , liste_des_champs_select ){
        let liste_des_champs_libelles=[];
        for( let j=0 ; j < les_jointures.length ; j++ ){
            if(les_jointures[j].alias2 === 'T0'
                   && les_jointures[j].alias_de_la_table === les_jointures[j].alias1
                   && obj_champ.nom_du_champ === les_jointures[j].champ2
            ){
                if( typeof ( typeof les_jointures[j].libelles_lien) === 'string'){
                    for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                        liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                    }
                }else{
                    if(Array.isArray( les_jointures[j].libelles_lien ) === true){
                        for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                            liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                        }
                    }else{
                        debugger;
                    }
                }
            }else if(les_jointures[j].alias1 === 'T0'
                   && les_jointures[j].alias_de_la_table === les_jointures[j].alias2
                   && obj_champ.nom_du_champ === les_jointures[j].champ1
            ){
                for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                    liste_des_champs_libelles.push( les_jointures[j].alias2 + '_' + les_jointures[j].libelles_lien[k] );
                }
            }
        }
        if(liste_des_champs_libelles.length === 0){
            if(obj_champ.hasOwnProperty( 'champ_pere' ) && obj_champ.champ_pere !== ''){
                /* il faut aller chercher les libelles parents */
                if(this.#obj_bdd[obj_champ.table_mere] === undefined){
                    if(obj_champ.table_mere === 'tbl_utilisateurs'){
                        throw new Error( 'le lien du champ ' + obj_champ.nom_du_champ + ' vers la table ' + obj_champ.table_mere + ' est indéfini, utilisez le mot clé session(chi_id_utilisateur) dans les requêtes' );
                    }else{
                        throw new Error( 'le lien du champ ' + obj_champ.nom_du_champ + ' vers la table ' + obj_champ.table_mere + ' est indéfini' );
                    }
                }
                let les_champs_de_la_table_mere=this.#obj_bdd[obj_champ.table_mere].champs;
                let trouve=null;
                for(let j in les_champs_de_la_table_mere){
                    if(les_champs_de_la_table_mere[j].meta.hasOwnProperty( 'est_libelle_lien' )
                           && les_champs_de_la_table_mere[j].meta.est_libelle_lien === 1
                    ){
                        trouve=j;
                        break;
                    }
                }
                if(trouve !== null){
                    /*
                      on a trouvé un champ lien direct dans la table mère qui joue le role de libellé
                      il faut aller férifier que la requete select possède ce lien
                    */
                    for(let j in liste_des_champs_select){
                        if(liste_des_champs_select[j].nom_du_champ === trouve && liste_des_champs_select[j].prefixe_du_champ !== 'T0'){
                            if(trouve === 'chp_cle_grandeur'){
                                /*
                                  mais si c'est un champ grandeur, il aurait du être trouvé plus haut
                                */
                            }else{
                                liste_des_champs_libelles.push( liste_des_champs_select[j].prefixe_du_champ + '_' + trouve );
                            }
                        }
                    }
                }else{
                    /*
                      pas de champ lien direct trouvé, on essaie de remonter aux n-y
                    */
                    for(let j in les_champs_de_la_table_mere){
                        if(les_champs_de_la_table_mere[j].hasOwnProperty( 'champ_pere' ) && les_champs_de_la_table_mere[j].champ_pere !== ''){
                            let les_champs_de_la_table_mere_de_la_table_mere=this.#obj_bdd[les_champs_de_la_table_mere[j].table_mere].champs;
                            let trouve2=null;
                            for(let k in les_champs_de_la_table_mere_de_la_table_mere){
                                if(les_champs_de_la_table_mere_de_la_table_mere[k].meta.hasOwnProperty( 'est_libelle_lien' )
                                       && les_champs_de_la_table_mere_de_la_table_mere[k].meta.est_libelle_lien === 1
                                ){
                                    trouve2=k;
                                    break;
                                }
                            }
                            if(trouve2 !== null){
                                for(let k in liste_des_champs_select){
                                    if(liste_des_champs_select[k].nom_du_champ === trouve2 && liste_des_champs_select[k].prefixe_du_champ !== 'T0'){
                                        liste_des_champs_libelles.push( liste_des_champs_select[k].prefixe_du_champ + '_' + trouve2 );
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return liste_des_champs_libelles;
    }
    /*
      =============================================================================================================
    */
    calcul_des_longueurs_des_champs_decimaux( longueur_du_champ , decimal_peut_etre_negatif ){
        let valeur_min='';
        let valeur_max='';
        let tabt=longueur_du_champ.split( ',' );
        if(tabt.length !== 2){
            return({"__xst" : __xer ,"__xme" : "le champ " + liste_des_champs_visualisation_update[i].nom_du_champ + " est un décimal mal défini"});
        }
        let nombre_total_de_chiffres=parseInt( tabt[0] , 10 );
        let dont_nombre_de_decimales=parseInt( tabt[1] , 10 );
        let nombre_de_chiffres_avant_la_virgule=nombre_total_de_chiffres - dont_nombre_de_decimales;
        let longueur_affichage_partie_entiere=nombre_de_chiffres_avant_la_virgule;
        if(nombre_de_chiffres_avant_la_virgule > 3){
            /* 9.0 999 999 999 => */
            valeur_max='9'.repeat( nombre_de_chiffres_avant_la_virgule );
            longueur_affichage_partie_entiere+=parseInt( (longueur_affichage_partie_entiere - 1) / 3 , 10 );
        }
        if(decimal_peut_etre_negatif === 1){
            /* une position pour mettre le signe "-" */
            longueur_affichage_partie_entiere+=1;
            if(nombre_de_chiffres_avant_la_virgule > 0){
                valeur_min='-' + '9'.repeat( nombre_de_chiffres_avant_la_virgule );
            }
        }else{
            valeur_min='0';
        }
        let longueur_affichage_partie_decimale=dont_nombre_de_decimales;
        if(longueur_affichage_partie_decimale > 0){
            if(dont_nombre_de_decimales > 0){
                if(nombre_de_chiffres_avant_la_virgule === 0){
                    valeur_max+='0.' + '9'.repeat( dont_nombre_de_decimales );
                    if(decimal_peut_etre_negatif === 1){
                        longueur_affichage_partie_entiere+=1;
                        valeur_min+='-0.' + '9'.repeat( dont_nombre_de_decimales );
                    }else{
                        longueur_affichage_partie_entiere+=1;
                        valeur_min='0';
                    }
                }else{
                    valeur_max+='.' + '9'.repeat( tabt[1] );
                    valeur_min+='.' + '9'.repeat( tabt[1] );
                }
            }
            if(longueur_affichage_partie_decimale > 3){
                longueur_affichage_partie_decimale+=parseInt( (longueur_affichage_partie_decimale - 1) / 3 , 10 );
            }
            /* une position pour le séparateur de décimale */
            longueur_affichage_partie_decimale+=1;
        }
        let longueur_affichage=longueur_affichage_partie_entiere + longueur_affichage_partie_decimale;
        return({
                "__xst" : __xsu ,
                "longueur_affichage" : longueur_affichage ,
                 longueur_affichage_partie_entiere  ,
                "longueur_affichage_partie_decimale" : longueur_affichage_partie_decimale ,
                "dont_nombre_de_decimales" : dont_nombre_de_decimales
            });
    }
    /*
      =============================================================================================================
    */
    ajouter_specifites_champs_update1( obj1 , ref_update ){
        let src_client2='';
        if(obj1 !== undefined){
            for(let i in obj1){
                src_client2+='"' + i + '" : /* sql_' + ref_update + ' */ ' + obj1[i] + ' ,';
            }
        }
        return src_client2;
    }
    /*
      =============================================================================================================
    */
    ajouter_specifites_champs_insert1( obj1 ){
        let src_client2='';
        if(obj1 !== undefined){
            for(let i in obj1){
                src_client2+='"' + i + '" : ' + obj1[i] + ' ,';
            }
        }
        return src_client2;
    }
    /*
      =============================================================================================================
    */
    générer_les_programmes( mat , d ){
        let src_client2='';
        let src_serveur_js2='';
        let chi_id_basedd_de_reference=parseInt( document.getElementById( 'vv_les_bases' ).value , 10 );
        let table_de_reference=document.getElementById( 'vv_les_tables' ).value;
        let champ_primaire='';
        for(let i in this.#obj_table.champs){
            if(this.#obj_table.champs[i].genre_objet_du_champ.che_est_incrément_genre === 1
                   || this.#obj_table.champs[i].genre_objet_du_champ.che_est_primaire_genre === 1
                   || this.#obj_table.champs[i].primary_key === true
            ){
                champ_primaire=i;
                break;
            }
        }
        if(champ_primaire === ''){
            return({"__xst" : __xer ,"__xme" : 'le champ primaire est absent de cette table<br /> [' + this.__ig1.nl2() + ']'});
        }
        let pour_sous_liste_uniquement=document.getElementById( 'pour_sous_liste_uniquement' ).checked ? ( 1 ) : ( 0 );
        let masquer_le_bouton_ajouter_et_retour=document.getElementById( 'masquer_le_bouton_ajouter_et_retour' ).checked ? ( 1 ) : ( 0 );
        let masquer_le_bouton_ajouter_seulement=document.getElementById( 'masquer_le_bouton_ajouter_seulement' ).checked ? ( 1 ) : ( 0 );
        let masquer_le_bouton_modifier_et_retour=document.getElementById( 'masquer_le_bouton_modifier_et_retour' ).checked ? ( 1 ) : ( 0 );
        let masquer_le_bouton_modifier1=document.getElementById( 'masquer_le_bouton_modifier1' ).checked ? ( 1 ) : ( 0 );
        let sans_bouton_dupliquer1=document.getElementById( 'sans_bouton_dupliquer1' ).checked ? ( 1 ) : ( 0 );
        let est_une_grandeur=document.getElementById( 'est_une_grandeur' ).checked ? ( 1 ) : ( 0 );
        let sans_sous_liste2=1;
        let contient_televersement=this.#obj_bdd[table_de_reference].meta.hasOwnProperty( 'contient_televersement' ) && this.#obj_bdd[table_de_reference].meta.contient_televersement === '1' ? ( 1 ) : ( 0 );
        /* document.getElementById( 'sans_sous_liste2' ).checked ? ( 1 ) : ( 0 ); */
        let avec_page_voir1=document.getElementById( 'avec_page_voir1' ).checked ? ( 1 ) : ( 0 );
        let avec_creer_et_dupliquer1=document.getElementById( 'avec_creer_et_dupliquer1' ).checked ? ( 1 ) : ( 0 );
        console.log( '%c référence : chi_id_basedd_de_reference=' + chi_id_basedd_de_reference + ' , table_de_reference=' + table_de_reference , 'background:lightblue;' );
        /*
          si des_champs_sont_references_dans_une_autre_table === true
          ça veut dire qu'il faut prévoir une sous liste qui 
          sera utilisée dans d'autres écrans
        */
        let des_champs_sont_references_dans_une_autre_table=false;
        for(let i in this.#dependances){
            let ref_base=parseInt( i , 10 );
            for(let j in this.#dependances[i]){
                if(ref_base === chi_id_basedd_de_reference && this.#dependances[i][j].table_mere === table_de_reference){
                    des_champs_sont_references_dans_une_autre_table=true;
                    break;
                }
            }
        }
        let des_champs_dependent_d_une_autre_table=false;
        for(let i in this.#dependances){
            let ref_base=parseInt( i , 10 );
            for(let j in this.#dependances[i]){
                if(this.#dependances[i][j].base_fille === chi_id_basedd_de_reference
                       && this.#dependances[i][j].table_fille === table_de_reference
                ){
                    des_champs_dependent_d_une_autre_table=true;
                    break;
                }
            }
        }
        let def_table=this.#obj_bdd[this.#nom_de_la_table];
        let indice_de_la_classe=document.getElementById( 'vv_indice_de_la_classe' ).value;
        if(this.#nom_de_la_table.substr( 0 , 4 ) === 'tbl_'){
            this.#nom_ref=this.#nom_de_la_table.substr( 4 );
            this.#nom_de_la_classe_générée1='c_' + this.#nom_ref + indice_de_la_classe;
            this.#nom_de_la_classe_générée2=this.#nom_ref + indice_de_la_classe;
        }else{
            this.#nom_ref=this.#nom_de_la_table;
            this.#nom_de_la_classe_générée1='c_' + this.#nom_ref + indice_de_la_classe;
            this.#nom_de_la_classe_générée2=this.#nom_ref + indice_de_la_classe;
        }
        let ref_select=document.getElementById( 'reference_requete_select' ).value;
        let ref_insert=document.getElementById( 'reference_requete_insert' ).value;
        let ref_delete=document.getElementById( 'reference_requete_delete' ).value;
        let ref_update=document.getElementById( 'reference_requete_update' ).value;
        let puiser_avec=parseInt( document.getElementById( 'puiser_avec' ).value , 10 );
        let ref_liste_ecran=document.getElementById( 'reference_requete_liste_ecran' ).value;
        let champ_est_libelle_lien=null;
        let liste_des_champs_insert=[];
        let champs_combinaison_insert=[];
        let specifites_champs_insert={};
        if(ref_insert !== ''){
            let objet_requete_insert=this.__ig1.__liste_des_sql[ref_insert];
            let matrice_insert=this.__ig1.__rev1.rev_tm( objet_requete_insert.cht_rev_requete );
            if(matrice_insert.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
            let mati=matrice_insert.__xva;
            for( let i=1 ; i < mati.length ; i=mati[i][12] ){
                if(mati[i][1] === 'insérer' && mati[i][2] === 'f'){
                    for( let j=i + 1 ; j < mati.length ; j=mati[j][12] ){
                        if(mati[j][1] === 'valeurs' && mati[j][2] === 'f'){
                            for( let k=j + 1 ; k < mati.length ; k=mati[k][12] ){
                                if(mati[k][1] === 'affecte' && mati[k][2] === 'f'){
                                    for( let l=k + 1 ; l < mati.length ; l=mati[l][12] ){
                                        if(mati[l][1] === 'champ' && mati[l][2] === 'f' && mati[l][8] === 1 && mati[l + 1][2] === 'c'){
                                            liste_des_champs_insert.push( {
                                                     /*  */
                                                    "nom_du_champ" : mati[l + 1][1] ,
                                                    "nom_variable_session" : ''
                                                } );
                                        }else if(mati[l][1] === 'session' && mati[l][2] === 'f' && mati[l][8] === 1 && mati[l + 1][2] === 'c'){
                                            liste_des_champs_insert[liste_des_champs_insert.length - 1].nom_variable_session=mati[l + 1][1];
                                        }
                                    }
                                }
                            }
                        }else if(mati[j][1] === 'specifites_champs_insert' && mati[j][2] === 'f'){
                            for( let k=j + 1 ; k < mati.length ; k=mati[k][12] ){
                                if(mati[k][1] !== '' && mati[k][1] !== '#' && mati[k][2] === 'f'){
                                    specifites_champs_insert[mati[k][1]]={};
                                    for( let l=k + 1 ; l < mati.length ; l=mati[l][12] ){
                                        if(mati[l][1] !== ''
                                               && mati[l][1] !== '#'
                                               && mati[l][2] === 'f'
                                               && mati[l][8] === 1
                                               && mati[l + 1][2] === 'c'
                                        ){
                                            if(mati[l + 1][4] === 1){
                                                specifites_champs_insert[mati[k][1]][mati[l][1]]='\'' + mati[l + 1][1].replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'';
                                            }else if(mati[l + 1][4] === 0){
                                                specifites_champs_insert[mati[k][1]][mati[l][1]]=mati[l + 1][1];
                                            }else{
                                                debugger;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            for(let i in liste_des_champs_insert){
                let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_insert[i].nom_du_champ];
                liste_des_champs_insert[i].champ_dans_la_base=champ_dans_la_base;
                if(champ_est_libelle_lien === null){
                    if(champ_dans_la_base.meta.hasOwnProperty( 'est_libelle_lien' ) && champ_dans_la_base.meta.est_libelle_lien === '1'){
                        champ_est_libelle_lien=liste_des_champs_insert[i];
                    }
                }
            }
            const le01=mati.length;
            for( let i=1 ; i < le01 ; i=mati[i][12] ){
                if(mati[i][1] === 'insérer' && mati[i][2] === 'f'){
                    for( let j=i + 1 ; j < le01 ; j=mati[j][12] ){
                        if(mati[j][1] === 'champs_combinaison_insert' && mati[j][2] === 'f'){
                            for( let k=j + 1 ; k < le01 ; k=mati[k][12] ){
                                if(mati[k][1] === '' && mati[k][2] === 'f'){
                                    let champs=[];
                                    let entete_liste='';
                                    let format_colonne='';
                                    let format_entete='';
                                    for( let l=k + 1 ; l < le01 ; l=mati[l][12] ){
                                        if(mati[l][1] === 'utiliser' && mati[l][2] === 'f'){
                                            let le_champ={"prefix" : '' ,"nom_du_champ" : '' ,"nom_complet_du_champ" : ''};
                                            for( let m=l + 1 ; m < le01 ; m=mati[m][12] ){
                                                if(mati[m][1] === 'champ' && mati[m][2] === 'f' && mati[m][8] === 1){
                                                    le_champ['nom_du_champ']=mati[m + 1][1];
                                                    le_champ['nom_complet_du_champ']=mati[m + 1][1];
                                                }
                                            }
                                            champs.push( le_champ );
                                        }
                                    }
                                    champs_combinaison_insert.push( {"combinaison" : champs} );
                                }
                            }
                        }
                    }
                }
            }
        }
        let mats=null;
        let liste_des_champs_condition_select=[];
        let liste_des_champs_select=[];
        if(ref_select !== ''){
            let objet_requete_select=this.__ig1.__liste_des_sql[ref_select];
            let matrice_select=this.__ig1.__rev1.rev_tm( objet_requete_select.cht_rev_requete );
            if(matrice_select.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
            mats=matrice_select.__xva;
            for( let i=1 ; i < mats.length ; i=mats[i][12] ){
                if(mats[i][1] === 'sélectionner' && mats[i][2] === 'f'){
                    for( let j=i + 1 ; j < mats.length ; j=mats[j][12] ){
                        if(mats[j][1] === 'valeurs' && mats[j][2] === 'f'){
                            for( let k=j + 1 ; k < mats.length ; k=mats[k][12] ){
                                if(mats[k][1] === 'champ' && mats[k][2] === 'f'){
                                    if(mats[k][8] === 2){
                                        if(mats[k + 1][1] === 'T0'){
                                            let table_mere=this.#obj_table.champs[mats[k + 2][1]].table_mere === undefined ? ( '' ) : ( this.#obj_table.champs[mats[k + 2][1]].table_mere );
                                            let champ_pere=this.#obj_table.champs[mats[k + 2][1]].champ_pere === undefined ? ( '' ) : ( this.#obj_table.champs[mats[k + 2][1]].champ_pere );
                                            liste_des_champs_select.push( {
                                                    "prefixe_du_champ" : mats[k + 1][1] ,
                                                    "nom_du_champ" : mats[k + 2][1] ,
                                                    "alias_table_mere" : '' ,
                                                    "table_mere" : table_mere ,
                                                    "champ_pere" : champ_pere ,
                                                    "nom_variable_session" : ''
                                                } );
                                        }else{
                                            liste_des_champs_select.push( {
                                                    "prefixe_du_champ" : mats[k + 1][1] ,
                                                    "nom_du_champ" : mats[k + 2][1] ,
                                                    "alias_table_mere" : '' ,
                                                    "table_mere" : '' ,
                                                    "champ_pere" : '' ,
                                                    "nom_variable_session" : ''
                                                } );
                                        }
                                    }else{
                                        debugger;
                                    }
                                }
                            }
                        }else if(mats[j][1] === 'conditions' && mats[j][2] === 'f'){
                            for( let k=j + 1 ; k < mats.length ; k++ ){
                                if(mats[k][1] === 'champ' && mats[k][2] === 'f'){
                                    if(mats[k][8] === 1 && mats[k + 1][2] === 'c'){
                                        liste_des_champs_condition_select.push( {"nom_du_champ" : mats[k + 1][1] ,"champ_dans_la_base" : null ,"nom_variable_session" : ''} );
                                    }else if(mats[k][8] === 2 && mats[k + 1][2] === 'c'){
                                        liste_des_champs_condition_select.push( {"nom_du_champ" : mats[k + 2][1] ,"champ_dans_la_base" : null ,"nom_variable_session" : ''} );
                                    }
                                }else if(mats[k][1] === 'session' && mats[k][2] === 'f' && mats[k][8] === 1 && mats[k + 1][2] === 'c'){
                                    liste_des_champs_condition_select[liste_des_champs_condition_select.length - 1].nom_variable_session=mats[k + 1][1];
                                }
                            }
                        }
                    }
                }
            }
        }
        for(let i in liste_des_champs_condition_select){
            let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_condition_select[i].nom_du_champ];
            liste_des_champs_condition_select[i].champ_dans_la_base=champ_dans_la_base;
        }
        let liste_des_champs_condition_delete=[];
        let liste_des_champs_visualisation_delete=[];
        let matd=null;
        if(ref_delete !== ''){
            let objet_requete_delete=this.__ig1.__liste_des_sql[ref_delete];
            let matrice_delete=this.__ig1.__rev1.rev_tm( objet_requete_delete.cht_rev_requete );
            if(matrice_delete.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
            matd=matrice_delete.__xva;
            for( let i=1 ; i < matd.length ; i=matd[i][12] ){
                if(matd[i][1] === 'supprimer' && matd[i][2] === 'f'){
                    for( let j=i + 1 ; j < matd.length ; j=matd[j][12] ){
                        if(matd[j][1] === 'conditions' && matd[j][2] === 'f'){
                            for( let k=j + 1 ; k < matd.length ; k++ ){
                                if(matd[k][1] === 'champ' && matd[k][2] === 'f' && matd[k][8] === 1 && matd[k + 1][2] === 'c'){
                                    liste_des_champs_condition_delete.push( {"nom_du_champ" : matd[k + 1][1] ,"champ_dans_la_base" : null} );
                                }
                            }
                        }else if(matd[j][1] === 'valeurs' && matd[j][2] === 'f'){
                            for( let k=j + 1 ; k < matd.length ; k++ ){
                                if(matd[k][1] === 'champ' && matd[k][2] === 'f' && matd[k][8] === 2 && matd[k + 1][2] === 'c'){
                                    liste_des_champs_visualisation_delete.push( {"nom_du_champ" : matd[k + 2][1] ,"champ_dans_la_base" : null} );
                                }
                            }
                        }
                    }
                }
            }
        }
        for(let i in liste_des_champs_visualisation_delete){
            let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_visualisation_delete[i].nom_du_champ];
            liste_des_champs_visualisation_delete[i].champ_dans_la_base=champ_dans_la_base;
        }
        for(let i in liste_des_champs_condition_delete){
            let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_condition_delete[i].nom_du_champ];
            liste_des_champs_condition_delete[i].champ_dans_la_base=champ_dans_la_base;
        }
        let liste_des_champs_update=[];
        let liste_des_champs_condition_update=[];
        let liste_des_champs_visualisation_update=[];
        let champs_combinaison_update=[];
        let specifites_champs_update={};
        let matu=null;
        if(ref_update !== ''){
            let objet_requete_update=this.__ig1.__liste_des_sql[ref_update];
            let matrice_update=this.__ig1.__rev1.rev_tm( objet_requete_update.cht_rev_requete );
            if(matrice_update.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
            let matu=matrice_update.__xva;
            let lngumat=matu.length;
            for( let i=1 ; i < lngumat ; i=matu[i][12] ){
                if(matu[i][1] === 'modifier' && matu[i][2] === 'f'){
                    for( let j=i + 1 ; j < lngumat ; j=matu[j][12] ){
                        if(matu[j][1] === 'valeurs' && matu[j][2] === 'f'){
                            for( let k=j + 1 ; k < lngumat ; k=matu[k][12] ){
                                if(matu[k][1] === 'affecte' && matu[k][2] === 'f'){
                                    for( let l=k + 1 ; l < lngumat ; l=matu[l][12] ){
                                        if(matu[l][1] === 'champ' && matu[l][2] === 'f' && matu[l][8] === 1 && matu[l + 1][2] === 'c'){
                                            let nom_du_champ=matu[l + 1][1];
                                            let on_affecte_une_constante='';
                                            let on_affecte_une_formule=0;
                                            if(matu[k][8] === 2 && matu[matu[l][12]][2] === 'c' && matu[matu[l][12]][1].substr( 0 , 1 ) !== ':'){
                                                if(matu[matu[l][12]][4] === 0){
                                                    on_affecte_une_constante=matu[matu[l][12]][1];
                                                }else if(matu[matu[l][12]][4] === 1){
                                                    on_affecte_une_constante='\'' + matu[matu[l][12]][1] + '\'';
                                                }else{
                                                    debugger;
                                                }
                                            }else if(matu[k][8] === 2 && matu[matu[l][12]][2] === 'f' ){
                                                on_affecte_une_formule=1;
                                            }
                                            liste_des_champs_update.push( {
                                                    "nom_du_champ" : nom_du_champ ,
                                                    "alias_table_mere" : '' ,
                                                    "table_mere" : this.#obj_table.champs[matu[l + 1][1]].table_mere??'' ,
                                                    "champ_pere" : this.#obj_table.champs[matu[l + 1][1]].champ_pere??'' ,
                                                    "on_affecte_une_constante" : on_affecte_une_constante ,
                                                    "nom_variable_session" : '' ,
                                                    "on_affecte_une_formule" : on_affecte_une_formule
                                                    
                                                } );
                                        }else if(matu[l][1] === 'session' && matu[l][2] === 'f' && matu[l][8] === 1 && matu[l + 1][2] === 'c'){
                                            liste_des_champs_update[liste_des_champs_update.length - 1].nom_variable_session=matu[l + 1][1];
                                        }
                                    }
                                }
                            }
                        }else if(matu[j][1] === 'conditions' && matu[j][2] === 'f'){
                            for( let k=j + 1 ; k < lngumat ; k++ ){
                                if(matu[k][1] === 'champ' && matu[k][2] === 'f' && matu[k + 1][2] === 'c'){
                                    if(matu[k][8] === 1){
                                        let nom_du_champ=matu[k + 1][1];
                                        let champ_session=false;
                                        liste_des_champs_condition_update.push( {"nom_du_champ" : nom_du_champ ,"champ_dans_la_base" : null ,"champ_session" : champ_session ,"nom_variable_session" : ''} );
                                    }else{
                                        this.__ig1.ajoute_message( {"__xst" : __xal ,"__xme" : 'la requete update contient une référence à un préfix de table ' + this.__ig1.__rev1.nl2()} );
                                        this.__ig1.affiche_les_messages();
                                    }
                                }else if(matu[k][1] === 'session' && matu[k][2] === 'f' && matu[k][8] === 1 && matu[k + 1][2] === 'c'){
                                    liste_des_champs_condition_update[liste_des_champs_condition_update.length - 1].nom_variable_session=matu[k + 1][1];
                                }
                            }
                        }else if(matu[j][1] === 'specifites_champs_update' && matu[j][2] === 'f'){
                            for( let k=j + 1 ; k < lngumat ; k=matu[k][12] ){
                                if(matu[k][1] !== '' && matu[k][1] !== '#' && matu[k][2] === 'f'){
                                    specifites_champs_update[matu[k][1]]={};
                                    for( let l=k + 1 ; l < lngumat ; l=matu[l][12] ){
                                        if(matu[l][1] !== ''
                                               && matu[l][1] !== '#'
                                               && matu[l][2] === 'f'
                                               && matu[l][8] === 1
                                               && matu[l + 1][2] === 'c'
                                        ){
                                            if(matu[l + 1][4] === 1){
                                                specifites_champs_update[matu[k][1]][matu[l][1]]='\'' + matu[l + 1][1].replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'';
                                            }else if(matu[l + 1][4] === 0){
                                                specifites_champs_update[matu[k][1]][matu[l][1]]=matu[l + 1][1];
                                            }else{
                                                debugger;
                                            }
                                        }
                                    }
                                }
                            }
                        }else if(matu[j][1] === 'champs_visualisation_update' && matu[j][2] === 'f'){
                            let lngumat=matu.length;
                            for( let k=j + 1 ; k < lngumat ; k=matu[k][12] ){
                                if(matu[k][1] === 'champ' && matu[k][2] === 'f' && matu[k][8] === 2 && matu[k + 1][2] === 'c'){
                                    let trouve=false;
                                    for(let l in liste_des_champs_select){
                                        if(liste_des_champs_select[l].prefixe_du_champ === matu[k + 1][1]
                                               && liste_des_champs_select[l].nom_du_champ === matu[k + 2][1]
                                        ){
                                            /* si le champ est dans le select, on l'intègre */
                                            let nom_du_champ=matu[k + 2][1];
                                            let prefixe_du_champ=matu[k + 1][1];
                                            let chi_id_basedd=0;
                                            let nom_de_la_table='';
                                            for( let m=i + 1 ; m < lngumat && chi_id_basedd === 0 ; m=matu[m][12] ){
                                                if(matu[m][1] === 'provenance' && matu[m][2] === 'f'){
                                                    for( let n=m + 1 ; n < lngumat && chi_id_basedd === 0 ; n=matu[n][12] ){
                                                        if((matu[n][1] === 'table_reference'
                                                                   || matu[n][1] === 'jointure_croisée'
                                                                   || matu[n][1] === 'jointure_gauche')
                                                               && matu[n][2] === 'f'
                                                        ){
                                                            for( let o=n + 1 ; o < lngumat ; o=matu[o][12] ){
                                                                if(matu[o][1] === 'source' && matu[o][2] === 'f'){
                                                                    for( let p=o + 1 ; p < lngumat && chi_id_basedd === 0 ; p=matu[p][12] ){
                                                                        if(matu[p][1] === 'nom_de_la_table' && matu[p][2] === 'f'){
                                                                            /* && matu[p][8]===1 && matu[p+1][2]==='c' && matu[p+1][1]===prefixe_du_champ */
                                                                            for( let q=p + 1 ; q < lngumat && chi_id_basedd === 0 ; q=matu[q][12] ){
                                                                                if(matu[q][1] === 'alias'
                                                                                       && matu[q][2] === 'f'
                                                                                       && matu[q][8] === 1
                                                                                       && matu[q + 1][2] === 'c'
                                                                                       && matu[q + 1][1] === prefixe_du_champ
                                                                                ){
                                                                                    for( let r=p + 1 ; r < lngumat && chi_id_basedd === 0 ; r=matu[r][12] ){
                                                                                        if(matu[r][1] === 'base' && matu[r][2] === 'f' && matu[r][8] === 1 && matu[r + 1][2] === 'c'){
                                                                                            chi_id_basedd=parseInt( matu[r + 1][1].replace( /b/ , '' ) , 10 );
                                                                                            nom_de_la_table=matu[p + 1][1];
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
                                                }
                                            }
                                            if(chi_id_basedd > 0){
                                                let matb=this.#les_bases[chi_id_basedd].matrice;
                                                let lngbmat=matb.length;
                                                for( let l=1 ; l < lngbmat && !trouve ; l=matb[l][12] ){
                                                    if(matb[l][1] === 'créer_table' && matb[l][2] === 'f'){
                                                        for( let m=l + 1 ; m < lngbmat && !trouve ; m=matb[m][12] ){
                                                            if(matb[m][1] === 'nom_de_la_table' && matb[m][2] === 'f' && matb[m + 1][1] === nom_de_la_table){
                                                                for( let o=l + 1 ; o < lngbmat && !trouve ; o=matb[o][12] ){
                                                                    if(matb[o][1] === 'champs' && matb[o][2] === 'f'){
                                                                        for( let p=o + 1 ; p < lngbmat && !trouve ; p=matb[p][12] ){
                                                                            if(matb[p][1] === 'champ' && matb[p][2] === 'f'){
                                                                                for( let q=p + 1 ; q < lngbmat && !trouve ; q=matb[q][12] ){
                                                                                    if(matb[q][1] === 'nom_du_champ' && matb[q][2] === 'f' && matb[q + 1][1] === nom_du_champ){
                                                                                        /* ok, c'est le champ , on reprend */
                                                                                        let espece_du_champ='';
                                                                                        let longueur_du_champ='';
                                                                                        let libelle_du_champ='';
                                                                                        for( let r=p + 1 ; r < lngbmat - 2 ; r=matb[r][12] ){
                                                                                            try{
                                                                                                if(matb[r][1] === 'espece_du_champ' && matb[r][2] === 'f' && matb[r][8] === 1 && matb[r + 1][2] === 'c'){
                                                                                                    espece_du_champ=matb[r + 1][1];
                                                                                                }else if(matb[r][1] === 'longueur_du_champ' && matb[r][2] === 'f' && matb[r + 1][2] === 'c'){
                                                                                                    if(matb[r][8] === 1){
                                                                                                        longueur_du_champ=matb[r + 1][1];
                                                                                                    }else if(matb[r][8] === 2 && matb[r + 2][2] === 'c'){
                                                                                                        longueur_du_champ=matb[r + 1][1] + ',' + matb[r + 2][1];
                                                                                                    }else{
                                                                                                        /* dans quel cas a-t-on une longueur de champ différente 1 ou 2 ??? */
                                                                                                        debugger;
                                                                                                    }
                                                                                                }else if(matb[r][1] === 'meta' && matb[r][2] === 'f'){
                                                                                                    for( let s=r + 1 ; s < lngbmat - 1 ; s=matb[s][12] ){
                                                                                                        if(matb[s][1] === 'libelle_du_champ' && matb[s][2] === 'f' && matb[s][8] === 1 && matb[s + 1][2] === 'c'){
                                                                                                            libelle_du_champ=matb[s + 1][1];
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }catch(e){
                                                                                                debugger;
                                                                                            }
                                                                                        }
                                                                                        liste_des_champs_visualisation_update.push( {
                                                                                                 /*  */
                                                                                                "prefixe_du_champ" : matu[k + 1][1] ,
                                                                                                "nom_du_champ" : matu[k + 2][1] ,
                                                                                                "libelle_du_champ" : libelle_du_champ ,
                                                                                                "champ_dans_la_base" : this.#obj_bdd[table_de_reference]['champs'][matu[k + 2][1]] ,
                                                                                                "espece_du_champ" : espece_du_champ ,
                                                                                                "longueur_du_champ" : longueur_du_champ
                                                                                            } );
                                                                                        trouve=true;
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
                                                /* console.log( chi_id_basedd + ' ' + nom_de_la_table + ' ' + matu[k+2][1] ) */
                                                break;
                                            }
                                        }
                                    }
                                    if(trouve === false){
                                        console.log( '%c le champ visualisation ' + matu[k + 1][1] + '.' + matu[k + 2][1] + 'non trouvé dans la requete select ' , 'color:red;background:yellow;' );
                                    }
                                }
                            }
                        }
                    }
                }
            }
            const le01=matu.length;
            for( let i=1 ; i < le01 ; i=matu[i][12] ){
                if(matu[i][1] === 'modifier' && matu[i][2] === 'f'){
                    for( let j=i + 1 ; j < le01 ; j=matu[j][12] ){
                        if(matu[j][1] === 'champs_combinaison_update' && matu[j][2] === 'f'){
                            /* champs_combinaison_update */
                            for( let k=j + 1 ; k < le01 ; k=matu[k][12] ){
                                if(matu[k][1] === '' && matu[k][2] === 'f'){
                                    let champs=[];
                                    let entete_liste='';
                                    let format_colonne='';
                                    let format_entete='';
                                    for( let l=k + 1 ; l < le01 ; l=matu[l][12] ){
                                        if(matu[l][1] === 'utiliser' && matu[l][2] === 'f'){
                                            let le_champ={"prefix" : '' ,"nom_du_champ" : '' ,"nom_complet_du_champ" : ''};
                                            for( let m=l + 1 ; m < le01 ; m=matu[m][12] ){
                                                if(matu[m][1] === 'champ' && matu[m][2] === 'f' && matu[m][8] === 2){
                                                    le_champ['prefix']=matu[m + 1][1];
                                                    le_champ['nom_du_champ']=matu[m + 2][1];
                                                    le_champ['nom_complet_du_champ']=matu[m + 1][1] + '_' + matu[m + 2][1];
                                                }
                                            }
                                            champs.push( le_champ );
                                        }
                                    }
                                    champs_combinaison_update.push( {"combinaison" : champs} );
                                }
                            }
                        }
                    }
                }
            }
        }
        for(let i in liste_des_champs_visualisation_update){
            let prefixe_du_champ=liste_des_champs_visualisation_update[i].prefixe_du_champ;
            let nom_du_champ=liste_des_champs_visualisation_update[i].nom_du_champ;
        }
        /* pour chaque champ de liste_des_champs_visualisation_update, il faut aller chercher le champ de la base */
        let update_contient_nur='';
        for(let i in liste_des_champs_condition_update){
            let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_condition_update[i].nom_du_champ];
            if(champ_dans_la_base.genre_objet_du_champ.che_est_nur_genre === 1){
                update_contient_nur=liste_des_champs_condition_update[i].nom_du_champ;
            }
            liste_des_champs_condition_update[i].champ_dans_la_base=champ_dans_la_base;
        }
        let les_jointures=[];
        if(mats !== null){
            let l01s=mats.length;
            for( let i=1 ; i < l01s ; i=mats[i][12] ){
                if(mats[i][2] === 'f' && 'sélectionner' === mats[i][1]){
                    for( var j=i + 1 ; j < l01s ; j=mats[j][12] ){
                        if(mats[j][1] === 'provenance' && mats[j][2] === 'f'){
                            for( var k=j + 1 ; k < l01s ; k=mats[k][12] ){
                                if(mats[k][2] === 'f'){
                                    let aa_provenance=mats[k][1];
                                    let nom_de_la_table='';
                                    let alias_de_la_table='';
                                    let chi_id_bdd=0;
                                    let alias1='';
                                    let champ1='';
                                    let alias2='';
                                    let champ2='';
                                    for( var l=k + 1 ; l < l01s ; l=mats[l][12] ){
                                        if(mats[l][1] === 'source' && mats[l][2] === 'f'){
                                            for( var m=l + 1 ; m < l01s ; m=mats[m][12] ){
                                                if(mats[m][1] === 'nom_de_la_table' && mats[m][2] === 'f'){
                                                    for( var n=m + 1 ; n < l01s ; n=mats[n][12] ){
                                                        if(mats[n][1] === 'alias' && mats[n][2] === 'f' && mats[n][8] === 1 && mats[n + 1][2] === 'c'){
                                                            alias_de_la_table=mats[n + 1][1];
                                                        }else if(mats[n][1] === 'base' && mats[n][2] === 'f' && mats[n][8] === 1 && mats[n + 1][2] === 'c'){
                                                            try{
                                                                chi_id_bdd=parseInt( mats[n + 1][1].replace( /b/ , '' ) );
                                                            } catch {}
                                                        }
                                                    }
                                                    for( var n=m + 1 ; n < l01s ; n=mats[n][12] ){
                                                        if(mats[n][2] === 'c'){
                                                            nom_de_la_table=mats[n][1];
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    for( var l=k + 1 ; l < l01s ; l=mats[l][12] ){
                                        if(mats[l][1] === 'contrainte' && mats[l][2] === 'f'){
                                            for( var m=l + 1 ; m < l01s ; m=mats[m][12] ){
                                                if(mats[m][1] === 'egal' && mats[m][2] === 'f'){
                                                    /* contrainte(egal(champ(T1,chi_id_groupe),champ(T0,chx_parent_groupe))) */
                                                    for( var n=m + 1 ; n < l01s ; n=mats[n][12] ){
                                                        if(mats[n][1] === 'champ' && mats[n][2] === 'f' && mats[n][8] === 2 && mats[n + 1][2] === 'c'){
                                                            if(alias1 === ''){
                                                                alias1=mats[n + 1][1];
                                                                champ1=mats[n + 2][1];
                                                            }else{
                                                                alias2=mats[n + 1][1];
                                                                champ2=mats[n + 2][1];
                                                            }
                                                        }else{
                                                            debugger;
                                                        }
                                                    }
                                                }else{
                                                    debugger;
                                                }
                                            }
                                        }
                                    }
                                    les_jointures.push( {
                                             /*  */
                                            "aa_provenance" : aa_provenance ,
                                            "chi_id_bdd" : chi_id_bdd ,
                                            "alias_de_la_table" : alias_de_la_table ,
                                            "nom_de_la_table" : nom_de_la_table ,
                                            "alias1" : alias1 ,
                                            "champ1" : champ1 ,
                                            "alias2" : alias2 ,
                                            "champ2" : champ2 ,
                                            "libelles_lien" : champ2
                                        } );
                                }
                            }
                        }
                    }
                }
            }
        }
        for( let i=0 ; i < les_jointures.length ; i++ ){
            let el=les_jointures[i];
            if(el.alias1 === el.alias_de_la_table){
                let libelle_lien=[];
                if(!this.#obj_bdd.hasOwnProperty( el.nom_de_la_table )){
                    /*
                      à voir pour les liens externes
                    */
                }else{
                    for(j in this.#obj_bdd[el.nom_de_la_table]['champs']){
                        if(this.#obj_bdd[el.nom_de_la_table]['champs'][j].meta.est_libelle_lien === 1
                               || this.#obj_bdd[el.nom_de_la_table]['champs'][j].meta.est_libelle_lien === '1'
                        ){
                            libelle_lien.push( j );
                        }
                    }
                    les_jointures[i].libelles_lien=libelle_lien;
                }
            }
        }
        for(let ind_update in liste_des_champs_update){
            let nom_du_champ=liste_des_champs_update[ind_update].nom_du_champ;
            /* ce champ fait-il référence à un champ amont qui est dans le ref_select */
            if(this.#obj_table.champs[nom_du_champ].hasOwnProperty( 'table_mere' )
                   && this.#obj_table.champs[nom_du_champ].table_mere !== ''
            ){
                let table_mere=this.#obj_table.champs[nom_du_champ].table_mere;
                /*
                  on va chercher l'alias de la table mere dans la requete select
                */
                let l01s=mats.length;
                for( let j=1 ; j < l01s ; j++ ){
                    if(mats[j][1] === 'provenance' && mats[j][2] === 'f'){
                        for( let k=j + 1 ; k < l01s ; k++ ){
                            if('nom_de_la_table' === mats[k][1] && mats[k][2] === 'f'){
                                for( let l=k + 1 ; l < l01s ; l=mats[l][12] ){
                                    if(mats[l][1] === table_mere){
                                        for( let m=k + 1 ; m < l01s ; m=mats[m][12] ){
                                            if(mats[m][1] === 'alias' && mats[m][2] === 'f' && mats[m][8] === 1 && mats[m + 1][2] === 'c'){
                                                this.#obj_table.champs[nom_du_champ]['alias']=mats[m + 1][1];
                                                liste_des_champs_update[ind_update].alias_table_mere=mats[m + 1][1];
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
        let liste_de_tables_liste_ecran={};
        let liste_des_champs_liste_ecran=[];
        let liste_des_champs_condition_liste_ecran={};
        let table_reference_est_table_virtuelle=[];
        let champs_combinaison_liste=[];
        let tab_tri_liste1={};
        if(ref_liste_ecran !== ''){
            let objet_requete_liste_ecran=this.__ig1.__liste_des_sql[ref_liste_ecran];
            let matrice_liste_ecran=this.__ig1.__rev1.rev_tm( objet_requete_liste_ecran.cht_rev_requete );
            if(matrice_liste_ecran.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
            let matle=matrice_liste_ecran.__xva;
            let le01=matle.length;
            for( let i=1 ; i < le01 ; i=matle[i][12] ){
                if(matle[i][1] === 'sélectionner' && matle[i][2] === 'f'){
                    for( let j=i + 1 ; j < le01 ; j=matle[j][12] ){
                        if(matle[j][1] === 'provenance' && matle[j][2] === 'f'){
                            for( let k=j + 1 ; k < le01 ; k=matle[k][12] ){
                                if((matle[k][1] === 'table_reference' || matle[k][1] === 'jointure_gauche') && matle[k][2] === 'f'){
                                    let nom_de_la_table='';
                                    let base='';
                                    let base_numerique=0;
                                    let alias='';
                                    let champ_contrainte1='';
                                    let alias_contrainte1='';
                                    let champ_contrainte2='';
                                    let alias_contrainte2='';
                                    for( let l=k + 1 ; l < le01 ; l=matle[l][12] ){
                                        if(matle[l][1] === 'source' && matle[l][2] === 'f'){
                                            for( let m=l + 1 ; m < le01 ; m=matle[m][12] ){
                                                if(matle[m][1] === 'nom_de_la_table' && matle[m][2] === 'f'){
                                                    for( let n=m + 1 ; n < le01 ; n=matle[n][12] ){
                                                        if(matle[n][2] === 'f' && matle[n][8] === 1){
                                                            if(matle[n][1] === 'alias'){
                                                                alias=matle[n + 1][1];
                                                            }else if(matle[n][1] === 'base'){
                                                                base=matle[n + 1][1];
                                                                base_numerique=parseInt( matle[n + 1][1].replace( /b/g , '' ) , 10 );
                                                            }
                                                        }else{
                                                            nom_de_la_table=matle[n][1];
                                                        }
                                                    }
                                                    if(matle[k][1] === 'table_reference'){
                                                        /*
                                                          
                                                        */
                                                        if(this.#obj_bdd[nom_de_la_table].meta.hasOwnProperty( 'est_table_virtuelle' )
                                                               && parseInt( this.#obj_bdd[nom_de_la_table].meta.est_table_virtuelle , 10 ) === 1
                                                        ){
                                                            table_reference_est_table_virtuelle=[
                                                                /* xxxx_fts , xxxx */
                                                                nom_de_la_table,
                                                                nom_de_la_table.substr( 0 , nom_de_la_table.length - 4 )
                                                            ];
                                                        }
                                                    }
                                                }
                                            }
                                        }else if(matle[l][1] === 'contrainte' && matle[l][2] === 'f'){
                                            for( let m=l + 1 ; m < le01 ; m=matle[m][12] ){
                                                if(matle[m][1] === 'egal' && matle[m][2] === 'f'){
                                                    for( let n=m + 1 ; n < le01 ; n=matle[n][12] ){
                                                        if(matle[n][1] === 'champ' && matle[n][2] === 'f' && matle[n][8] === 2){
                                                            if(champ_contrainte1 === ''){
                                                                alias_contrainte1=matle[n + 1][1];
                                                                champ_contrainte1=matle[n + 2][1];
                                                            }else{
                                                                alias_contrainte2=matle[n + 1][1];
                                                                champ_contrainte2=matle[n + 2][1];
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    liste_de_tables_liste_ecran[alias]={
                                         /*  */
                                        "alias" : alias ,
                                        "base" : base ,
                                        "base_numerique" : base_numerique ,
                                        "nom_de_la_table" : nom_de_la_table ,
                                        "champ_contrainte1" : champ_contrainte1 ,
                                        "alias_contrainte1" : alias_contrainte1 ,
                                        "champ_contrainte2" : champ_contrainte2 ,
                                        "alias_contrainte2" : alias_contrainte2
                                    };
                                }
                            }
                        }else if(matle[j][1] === 'complements' && matle[j][2] === 'f'){
                            for( let k=j + 1 ; k < le01 ; k=matle[k][12] ){
                                if(matle[k][1] === 'trier_par' && matle[k][2] === 'f'){
                                    for( let l=k + 1 ; l < le01 ; l=matle[l][12] ){
                                        if(matle[l][1] === '' && matle[l][2] === 'f'){
                                            let prefix='';
                                            let chp='';
                                            let ordre='';
                                            for( let m=l + 1 ; m < le01 ; m=matle[m][12] ){
                                                /* (champ(`T0`,`chi_id_client`),décroissant()) */
                                                if(matle[m][1] === 'champ'
                                                       && matle[m][2] === 'f'
                                                       && matle[m][8] === 2
                                                       && matle[m + 1][2] === 'c'
                                                       && matle[m + 2][2] === 'c'
                                                ){
                                                    prefix=matle[m + 1][1];
                                                    chp=matle[m + 2][1];
                                                }else if(matle[m][1] === 'décroissant' && matle[m][2] === 'f' && matle[m][8] === 0){
                                                    ordre='DESC';
                                                }else if(matle[m][1] === 'croissant' && matle[m][2] === 'f' && matle[m][8] === 0){
                                                    ordre='ASC';
                                                }
                                            }
                                            if(prefix !== '' && chp !== '' && ordre !== ''){
                                                tab_tri_liste1["`" + prefix + "`.`" + chp + "`"]=ordre;
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            for( let i=1 ; i < le01 ; i=matle[i][12] ){
                if(matle[i][1] === 'sélectionner' && matle[i][2] === 'f'){
                    for( let j=i + 1 ; j < le01 ; j=matle[j][12] ){
                        if(matle[j][1] === 'valeurs' && matle[j][2] === 'f'){
                            for( let k=j + 1 ; k < le01 ; k=matle[k][12] ){
                                if(matle[k][1] === 'champ' && matle[k][2] === 'f' && matle[k][8] === 2){
                                    liste_des_champs_liste_ecran.push( {"nom_du_champ" : matle[k + 2][1] ,"préfixe_du_champ" : matle[k + 1][1] ,"champ_dans_la_base" : null} );
                                }
                            }
                        }
                    }
                }
            }
            for( let i=1 ; i < le01 ; i=matle[i][12] ){
                if(matle[i][1] === 'sélectionner' && matle[i][2] === 'f'){
                    for( let j=i + 1 ; j < le01 ; j=matle[j][12] ){
                        if(matle[j][1] === 'champs_combinaison_liste' && matle[j][2] === 'f'){
                            /* champs_combinaison_liste */
                            for( let k=j + 1 ; k < le01 ; k=matle[k][12] ){
                                if(matle[k][1] === '' && matle[k][2] === 'f'){
                                    let champs=[];
                                    let entete_liste='';
                                    let format_colonne='';
                                    let format_entete='';
                                    for( let l=k + 1 ; l < le01 ; l=matle[l][12] ){
                                        if(matle[l][1] === 'utiliser' && matle[l][2] === 'f'){
                                            let le_champ={
                                                "prefix" : '' ,
                                                "nom_du_champ" : '' ,
                                                "nom_complet_du_champ" : '' ,
                                                "htm_pref" : '' ,
                                                "htm_clas" : '' ,
                                                "htm_prop" : '' ,
                                                "htm_post" : '' ,
                                                "le_champ_dans_la_base" : null
                                            };
                                            for( let m=l + 1 ; m < le01 ; m=matle[m][12] ){
                                                if(matle[m][1] === 'champ' && matle[m][2] === 'f' && matle[m][8] === 2){
                                                    le_champ['prefix']=matle[m + 1][1];
                                                    le_champ['nom_du_champ']=matle[m + 2][1];
                                                    le_champ['nom_complet_du_champ']=matle[m + 1][1] + '_' + matle[m + 2][1];
                                                }else if(matle[m][1] === 'htm_pref' && matle[m][2] === 'f' && matle[m][8] === 1){
                                                    le_champ['htm_pref']=matle[m + 1][1];
                                                }else if(matle[m][1] === 'htm_post' && matle[m][2] === 'f' && matle[m][8] === 1){
                                                    le_champ['htm_post']=matle[m + 1][1];
                                                }else if(matle[m][1] === 'htm_clas' && matle[m][2] === 'f' && matle[m][8] === 1){
                                                    le_champ['htm_clas']=matle[m + 1][1];
                                                }else if(matle[m][1] === 'htm_prop' && matle[m][2] === 'f' && matle[m][8] === 1){
                                                    le_champ['htm_prop']=matle[m + 1][1];
                                                }
                                            }
                                            champs.push( le_champ );
                                        }else if(matle[l][1] === 'entete_liste' && matle[l][2] === 'f' && matle[l][8] === 1){
                                            entete_liste=matle[l + 1][1];
                                        }else if(matle[l][1] === 'format_colonne' && matle[l][2] === 'f' && matle[l][8] === 1){
                                            format_colonne=matle[l + 1][1];
                                        }else if(matle[l][1] === 'format_entete' && matle[l][2] === 'f' && matle[l][8] === 1){
                                            format_entete=matle[l + 1][1];
                                        }
                                    }
                                    champs_combinaison_liste.push( {"combinaison" : champs ,"entete_liste" : entete_liste ,"format_colonne" : format_colonne ,"format_entete" : format_entete} );
                                }
                            }
                        }
                    }
                }
            }
            for( let i=1 ; i < le01 ; i=matle[i][12] ){
                if(matle[i][1] === 'sélectionner' && matle[i][2] === 'f'){
                    for( let j=i + 1 ; j < le01 ; j=matle[j][12] ){
                        if(matle[j][1] === 'conditions' && matle[j][2] === 'f'){
                            for( let k=j + 1 ; k < le01 && matle[k][3] > matle[j][3] ; k++ ){
                                if(matle[k][1] === 'champ' && matle[k][2] === 'f' && matle[k][8] === 2){
                                    if(matle[matle[k][7]][1] === 'comme'
                                           || matle[matle[k][7]][1] === 'egal'
                                           || matle[matle[k][7]][1] === 'inf'
                                           || matle[matle[k][7]][1] === 'sup'
                                           || matle[matle[k][7]][1] === 'infegal'
                                           || matle[matle[k][7]][1] === 'supegal'
                                           || matle[matle[k][7]][1] === 'pas_dans'
                                           || matle[matle[k][7]][1] === 'dans'
                                    ){
                                        let cle='';
                                        let libelle_selection='';
                                        if(matle[matle[k][7]][1] === 'comme' || matle[matle[k][7]][1] === 'egal'){
                                            libelle_selection='';
                                        }else if(matle[matle[k][7]][1] === 'inf'){
                                            libelle_selection=' &lt;';
                                        }else if(matle[matle[k][7]][1] === 'sup'){
                                            libelle_selection=' >';
                                        }else if(matle[matle[k][7]][1] === 'infegal'){
                                            libelle_selection=' <=';
                                        }else if(matle[matle[k][7]][1] === 'supegal'){
                                            libelle_selection=' >=';
                                        }else if(matle[matle[k][7]][1] === 'pas_dans'){
                                            libelle_selection=' NOT IN';
                                        }else if(matle[matle[k][7]][1] === 'dans'){
                                            libelle_selection=' IN';
                                        }else{
                                            console.log( 'il manque le traitement du libelle ' + matle[matle[k][7]][1] + ' ' + this.__ig1.nl2() + '' , 'color:red;background-color:yellow;' );
                                            /* matle[matle[k][7]][1] */
                                            debugger;
                                        }
                                        if(matle[k][9] === 1){
                                            /*
                                              premier enfant, on va voir si le deuxième enfant est une variable
                                              qui commence par un ":" :T0_xxxx 
                                            */
                                            for( let l=matle[matle[k][7]][0] + 1 ; l < le01 ; l=matle[l][12] ){
                                                if(matle[l][2] === 'c' && matle[l][9] === 2){
                                                    if(matle[l][1].substr( 0 , 1 ) === ':'){
                                                        cle=matle[l][1].substr( 1 );
                                                    }
                                                }
                                            }
                                        }else{
                                            console.error( '%c \nattention \n' , 'background:red;color:yellow;' );
                                            debugger;
                                        }
                                        if(cle !== ''){
                                            /* let cle=matle[k + 1][1] + '_' + matle[k + 2][1]; */
                                            liste_des_champs_condition_liste_ecran[cle]={
                                                 /*  */
                                                "nom_du_champ" : matle[k + 2][1] ,
                                                "préfixe_du_champ" : matle[k + 1][1] ,
                                                "champ_dans_la_base" : null ,
                                                "libelle_selection" : libelle_selection
                                            };
                                        }
                                    }else{
                                        console.error( '%c \nattention condition "' + matle[matle[k][7]][1] + '" non prise en compte\n' , 'background:red;color:yellow;' );
                                        debugger;
                                    }
                                }
                            }
                        }
                    }
                }
            }
            for(let i in liste_des_champs_condition_liste_ecran){
                let elem=liste_des_champs_condition_liste_ecran[i];
                if(liste_des_champs_condition_liste_ecran[i].préfixe_du_champ === 'T0'){
                    let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_condition_liste_ecran[i].nom_du_champ];
                    liste_des_champs_condition_liste_ecran[i].champ_dans_la_base=champ_dans_la_base;
                }else{
                    let ref_table=liste_de_tables_liste_ecran[liste_des_champs_condition_liste_ecran[i].préfixe_du_champ];
                    let nt=ref_table.nom_de_la_table;
                    let aa=this.#obj_bdd[nt];
                    if(aa === undefined){
                        let numero_de_base=liste_de_tables_liste_ecran[liste_des_champs_condition_liste_ecran[i].préfixe_du_champ].base_numerique;
                        let mat2=this.#les_bases[numero_de_base].matrice;
                        let l02=mat2.length;
                        let obj_oout=null;
                        for( let j=1 ; j < l02 ; j=mat2[j][12] ){
                            if(mat2[j][2] === 'f' && mat2[j][1] === 'créer_table'){
                                let nom_de_la_table='';
                                for( let k=j + 1 ; k < l02 ; k=mat2[k][12] ){
                                    if(mat2[k][2] === 'f' && mat2[k][1] === 'nom_de_la_table' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                                        nom_de_la_table=mat2[k + 1][1];
                                    }
                                }
                                if(nom_de_la_table === nt){
                                    obj_oout=this.enrichir_table_de_base( mat2 , j , numero_de_base , nom_de_la_table );
                                }
                            }
                        }
                        this.#obj_bdd[nt]=obj_oout.oout;
                        liste_des_champs_condition_liste_ecran[i].champ_dans_la_base=obj_oout.oout.champs[liste_des_champs_condition_liste_ecran[i].nom_du_champ];
                        liste_des_champs_condition_liste_ecran[i]['nom_table_externe']=nt;
                        liste_des_champs_condition_liste_ecran[i]['nom_champ_externe']=liste_des_champs_condition_liste_ecran[i].nom_du_champ;
                        /*
                          le champ fait référence à une table dans une autre base
                          exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                          que le champ commercial fait référence la table "utilisateur"
                        */
                    }else{
                        let champ_dans_la_base=aa['champs'][liste_des_champs_condition_liste_ecran[i].nom_du_champ];
                        liste_des_champs_condition_liste_ecran[i].champ_dans_la_base=champ_dans_la_base;
                    }
                }
            }
            /*
              recherche du champ est_libelle_lien
            */
            for(let i in liste_des_champs_liste_ecran){
                if(liste_des_champs_liste_ecran[i].préfixe_du_champ === 'T0'){
                    /* champ T0 */
                    let champ_dans_la_base=this.#obj_table.champs[liste_des_champs_liste_ecran[i].nom_du_champ];
                    liste_des_champs_liste_ecran[i].champ_dans_la_base=champ_dans_la_base;
                    if(champ_est_libelle_lien === null){
                        if(champ_dans_la_base.meta.hasOwnProperty( 'est_libelle_lien' ) && champ_dans_la_base.meta.est_libelle_lien === '1'){
                            champ_est_libelle_lien=liste_des_champs_liste_ecran[i];
                        }
                    }
                    if(champ_dans_la_base.espece_du_champ === "DECIMAL"){
                        let nombre_de_decimales=0;
                        let lng_size=21;
                        let lng_maxlength=21;
                        try{
                            if(champ_dans_la_base.longueur_du_champ.indexOf( ',' ) >= 0){
                                let tabt=champ_dans_la_base.longueur_du_champ.split( ',' );
                                if(tabt.length > 1){
                                    nombre_de_decimales=tabt[1];
                                }
                            }
                            liste_des_champs_liste_ecran[i]['nombre_de_decimales']=nombre_de_decimales;
                        }catch(e){
                            debugger;
                        }
                    }
                }else{
                    /* champ Tn */
                    let nt=liste_de_tables_liste_ecran[liste_des_champs_liste_ecran[i].préfixe_du_champ].nom_de_la_table;
                    let aa=this.#obj_bdd[nt];
                    if(aa === undefined){
                        /*
                          le champ fait référence à une table dans une autre base
                          exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                          que le champ commercial fait référence la table "utilisateur"
                        */
                    }else{
                        let champ_dans_la_base=aa['champs'][liste_des_champs_liste_ecran[i].nom_du_champ];
                        liste_des_champs_liste_ecran[i].champ_dans_la_base=champ_dans_la_base;
                        if(champ_dans_la_base.espece_du_champ === "DECIMAL"){
                            let nombre_de_decimales=0;
                            let lng_size=21;
                            let lng_maxlength=21;
                            if(champ_dans_la_base.longueur_du_champ.indexOf( ',' ) >= 0){
                                let tabt=champ_dans_la_base.longueur_du_champ.split( ',' );
                                if(tabt.length > 1){
                                    nombre_de_decimales=tabt[1];
                                }
                            }
                            liste_des_champs_liste_ecran[i]['nombre_de_decimales']=nombre_de_decimales;
                        }
                    }
                }
            }
            /*
              recherche des types de champs pour les combinaisons
            */
            for(let i in champs_combinaison_liste){
                let tt=champs_combinaison_liste[i];
                for(j in tt.combinaison){
                    let champ=tt.combinaison[j];
                    if(champ.nom_complet_du_champ.substr( 0 , 3 ) === 'T0_'){
                        let le_champ_dans_la_base=this.#obj_table.champs[champ.nom_du_champ];
                        champs_combinaison_liste[i].combinaison[j].le_champ_dans_la_base=le_champ_dans_la_base;
                        champs_combinaison_liste[i].combinaison[j]['espece_du_champ']=le_champ_dans_la_base.espece_du_champ;
                        if(le_champ_dans_la_base.espece_du_champ === "DECIMAL"){
                            let lng_size=21;
                            let lng_maxlength=21;
                            if(le_champ_dans_la_base.longueur_du_champ.indexOf( ',' ) >= 0){
                                let tabt=le_champ_dans_la_base.longueur_du_champ.split( ',' );
                                /* +1 pour la virgule 4,2 indique 4 positions numériques dont 2 virgules */
                                lng_maxlength=parseInt( tabt[0] , 10 ) + 1;
                                if(lng_maxlength < lng_size){
                                    lng_size=lng_maxlength;
                                }
                                champs_combinaison_liste[i].combinaison[j]['nombre_de_decimales']=tabt[1];
                            }
                        }
                    }else{
                        let nt=liste_de_tables_liste_ecran[champs_combinaison_liste[i].combinaison[j].prefix].nom_de_la_table;
                        let aa=this.#obj_bdd[nt];
                        if(aa === undefined){
                            /*
                              le champ fait référence à une table dans une autre base
                              exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                              que le champ commercial fait référence la table "utilisateur"
                            */
                        }else{
                            let le_champ_dans_la_base=aa['champs'][champ.nom_du_champ];
                            champs_combinaison_liste[i].combinaison[j].le_champ_dans_la_base=le_champ_dans_la_base;
                            if(le_champ_dans_la_base.espece_du_champ === "DECIMAL"){
                                let lng_size=21;
                                let lng_maxlength=21;
                                if(le_champ_dans_la_base.longueur_du_champ.indexOf( ',' ) >= 0){
                                    let tabt=le_champ_dans_la_base.longueur_du_champ.split( ',' );
                                    /* +1 pour la virgule 4,2 indique 4 positions numériques dont 2 virgules */
                                    lng_maxlength=parseInt( tabt[0] , 10 ) + 1;
                                    if(lng_maxlength < lng_size){
                                        lng_size=lng_maxlength;
                                    }
                                    champs_combinaison_liste[i].combinaison[j]['nombre_de_decimales']=tabt[1];
                                }
                            }
                        }
                    }
                }
            }
        }
        let alias_a_ignorer=[];
        src_serveur_js2+='const __xer=/* code erreur */0;\r\n';
        src_serveur_js2+='const __xsu=/* code succès */1;\r\n';
        src_serveur_js2+='const __xal=/* code alarme */2;\r\n';
        src_serveur_js2+='const __xif=/* code information */3;\r\n';
        src_serveur_js2+='const __xdv=/* code déverminage */4;\r\n';
        src_serveur_js2+='const __xst=/* statut */\'__xst\';\r\n';
        src_serveur_js2+='const __xva=/* valeurs */\'__xva\';\r\n';
        src_serveur_js2+='const __xsi=/* signaux */\'__xsi\';\r\n';
        src_serveur_js2+='const __xac=/* actions */\'__xac\';\r\n';
        if(this.serveur_cht_import_module_rev_source !== null && this.serveur_cht_import_module_rev_source.trim() !== ''){
            let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( this.serveur_cht_import_module_rev_source , {} );
            if(obj1.__xst !== __xsu){
                return({
                        "__xst" : __xer ,
                        "__xme" : ' erreur de conversion de la définition des imports des modules dans le source serveur ' + this.__ig1.nl2()
                    });
            }
            src_serveur_js2+='\r\n' + obj1.__xva;
        }
        src_serveur_js2+='/*\r\n';
        src_serveur_js2+='  =====================================================================================================================\r\n';
        src_serveur_js2+='*/\r\n';
        src_serveur_js2+='class ' + this.#nom_de_la_classe_générée2 + '{\r\n';
        /*
          
        */
        let nom_du_source_serveur=this.#nom_de_la_classe_générée2 + '_s.js';
        let nom_du_source_client=this.#nom_de_la_classe_générée2 + '_c.js';
        let tableau_des_extraits_client=[];
        let tableau_des_extraits_serveur=[];
        if(this.#rev_extrait_mat !== null){
            let tabtemp=[nom_du_source_serveur,nom_du_source_client];
            for(let nom_source in tabtemp){
                if(this.#rev_extrait_mat.hasOwnProperty( tabtemp[nom_source] )){
                    let mat_frag1=this.#rev_extrait_mat[tabtemp[nom_source]];
                    let lng01=mat_frag1.length;
                    for( let i=1 ; i < lng01 ; i=mat_frag1[i][12] ){
                        if(mat_frag1[i][1] === 'definition_de_classe' && mat_frag1[i][2] === 'f'){
                            for( let j=i + 1 ; j < lng01 ; j=mat_frag1[j][12] ){
                                if(mat_frag1[j][1] === 'contenu' && mat_frag1[j][2] === 'f'){
                                    for( let k=j + 1 ; k < lng01 ; k=mat_frag1[k][12] ){
                                        if(mat_frag1[k][1] === 'méthode' && mat_frag1[k][2] === 'f'){
                                            let position_methode_serveur=k;
                                            let position_contenu_methode_serveur='';
                                            let nom_methode_serveur='';
                                            for( let l=k + 1 ; l < lng01 ; l=mat_frag1[l][12] ){
                                                if(mat_frag1[l][1] === 'definition' && mat_frag1[l][2] === 'f'){
                                                    for( let m=l + 1 ; m < lng01 ; m=mat_frag1[m][12] ){
                                                        if(mat_frag1[m][1] === 'nom' && mat_frag1[m][2] === 'f' && mat_frag1[m][8] === 1 && mat_frag1[m + 1][2] === 'c'){
                                                            nom_methode_serveur=mat_frag1[m + 1][1];
                                                        }
                                                    }
                                                }else if(mat_frag1[l][1] === 'contenu' && mat_frag1[l][2] === 'f'){
                                                    for( let m=l + 1 ; m < lng01 ; m=mat_frag1[m][12] ){
                                                        if(mat_frag1[m][1] === 'nom' && mat_frag1[m][2] === 'f' && mat_frag1[m][8] === 1 && mat_frag1[m + 1][2] === 'c'){
                                                            position_contenu_methode_serveur=m + 1;
                                                        }
                                                    }
                                                }
                                            }
                                            if(nom_methode_serveur !== ''){
                                                let src_js='';
                                                let obj_src_rev_txt=this.__ig1.__rev1.matrice_vers_source_rev1( mat_frag1 , k , true , k + 1 );
                                                if(obj_src_rev_txt.__xst === __xsu){
                                                    let src_rev='#(\r\n';
                                                    src_rev+='  =========================== extrait =========================================================================\r\n';
                                                    src_rev+='),méthode(' + obj_src_rev_txt.__xva + ')';
                                                    let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( src_rev , {} );
                                                    if(obj1.__xst === __xsu){
                                                        src_js='\n    ' + obj1.__xva.replace( /\n/g , '\n    ' );
                                                    }
                                                }
                                                if(tabtemp[nom_source] === nom_du_source_serveur){
                                                    tableau_des_extraits_serveur.push( {
                                                             /*  */
                                                            "nom_methode_serveur" : nom_methode_serveur ,
                                                            "position_methode_serveur" : position_methode_serveur ,
                                                            "position_contenu_methode_serveur" : position_contenu_methode_serveur ,
                                                            "src_js" : src_js
                                                        } );
                                                }else if(tabtemp[nom_source] === nom_du_source_client){
                                                    tableau_des_extraits_client.push( {
                                                             /*  */
                                                            "nom_methode_client" : nom_methode_serveur ,
                                                            "position_methode_client" : position_methode_serveur ,
                                                            "position_contenu_methode_client" : position_contenu_methode_serveur ,
                                                            "src_js" : src_js
                                                        } );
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
        }
        /*
          =====================================================================================================
          ajouter__après__ et ajouter__avant__
          =====================================================================================================
        */
        let indice_methode_page_modification1=0;
        let mat_pm2=[];
        let lng_pm2=0;
        let liste_des_fonctions_pages1={};
        for(let i in tableau_des_extraits_client){
            if(tableau_des_extraits_client[i].nom_methode_client === 'page_modification1'
                   || tableau_des_extraits_client[i].nom_methode_client === 'page_creer1'
            ){
                let cible='page_modification1';
                if(tableau_des_extraits_client[i].nom_methode_client === 'page_creer1'){
                    cible='page_creer1';
                }
                let tableau_des_commentaires_js=[];
                let obj0=null;
                try{
                    let le_parseur=window.acorn.Parser;
                    obj0=le_parseur.parse( 'class ___la_classe_bidon{' + tableau_des_extraits_client[i].src_js + '}' , {"ecmaVersion" : 'latest' ,"sourceType" : 'module' ,"ranges" : false ,"onComment" : tableau_des_commentaires_js} );
                }catch(e){
                    return({
                            "__xst" : __xer ,
                            "__xme" : 'le source javascript de la fonction pour liste n\'a pas pu interprétée correctement' + this.__ig1.nl2( e )
                        });
                }
                let obj1=this.#objet_conversionw_ast_js_vers_rev1.traite_ast( obj0.body , tableau_des_commentaires_js , {} );
                if(obj1.__xst !== __xsu){
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
                let obj2=this.__ig1.__rev1.t2m( obj1.__xva );
                if(obj2.__xst !== __xsu){
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
                /* matrice page_mod2 */
                mat_pm2=obj2.__xva;
                /*#
                  definition_de_classe(
                     nom_classe(___la_classe_bidon),
                     contenu(
                        #(
                          =========================== extrait =========================================================================
                        ),
                        méthode(
                           definition(nom(page_modification1),argument(mat),argument(d),argument(le_colis1,defaut(null))),
                           contenu(
                              #(
                                debut_de_après_fld_sequence_modele
                              ),
                              fonction(
                                 definition(nom(ajouter__après__fld_sequence_modele)),
                                 contenu(...)
                              )
                           )
                        )
                     )
                  )
                */
                /* let fonction_pour_liste1=obj1.__xva.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ); */
                lng_pm2=mat_pm2.length;
                for( let i=1 ; i < lng_pm2 ; i=mat_pm2[i][12] ){
                    if(mat_pm2[i][1] === 'definition_de_classe' && mat_pm2[i][2] === 'f'){
                        for( let j=i + 1 ; j < lng_pm2 ; j=mat_pm2[j][12] ){
                            if(mat_pm2[j][1] === 'contenu' && mat_pm2[j][2] === 'f'){
                                for( let k=j + 1 ; k < lng_pm2 ; k=mat_pm2[k][12] ){
                                    if(mat_pm2[k][1] === 'méthode' && mat_pm2[k][2] === 'f'){
                                        indice_methode_page_modification1=0;
                                        for( let l=k + 1 ; l < lng_pm2 ; l=mat_pm2[l][12] ){
                                            if(mat_pm2[l][1] === 'definition' && mat_pm2[l][2] === 'f'){
                                                for( let m=l + 1 ; m < lng_pm2 ; m=mat_pm2[m][12] ){
                                                    if(mat_pm2[m][1] === 'nom' && mat_pm2[m][2] === 'f'){
                                                        for( let n=m + 1 ; n < lng_pm2 ; n=mat_pm2[n][12] ){
                                                            if(mat_pm2[n][1] === cible && mat_pm2[n][2] === 'c'){
                                                                /* on a trouve la méthode page_modification1 */
                                                                indice_methode_page_modification1=k;
                                                                break;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                        if(indice_methode_page_modification1 > 0){
                                            /* on va chercher les fonctions dans cette méthode */
                                            for( let o=k + 1 ; o < lng_pm2 ; o=mat_pm2[o][12] ){
                                                if(mat_pm2[o][1] === 'contenu' && mat_pm2[o][2] === 'f'){
                                                    for( let p=o + 1 ; p < lng_pm2 ; p=mat_pm2[p][12] ){
                                                        if(mat_pm2[p][1] === 'fonction' && mat_pm2[p][2] === 'f'){
                                                            let nom_de_la_fonction='';
                                                            for( let q=p + 1 ; q < lng_pm2 ; q=mat_pm2[q][12] ){
                                                                if(mat_pm2[q][1] === 'definition' && mat_pm2[q][2] === 'f'){
                                                                    for( let r=q + 1 ; r < lng_pm2 ; r=mat_pm2[r][12] ){
                                                                        if(mat_pm2[r][1] === 'nom' && mat_pm2[r][2] === 'f' && mat_pm2[r][8] === 1 && mat_pm2[r + 1][2] === 'c'){
                                                                            nom_de_la_fonction=mat_pm2[r + 1][1];
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                            if(nom_de_la_fonction !== ''){
                                                                for( let q=p + 1 ; q < lng_pm2 ; q=mat_pm2[q][12] ){
                                                                    if(mat_pm2[q][1] === 'contenu' && mat_pm2[q][2] === 'f'){
                                                                        if(!liste_des_fonctions_pages1.hasOwnProperty( cible )){
                                                                            liste_des_fonctions_pages1[cible]={};
                                                                        }
                                                                        let osr1=this.__ig1.__rev1.m2t( mat_pm2 , q );
                                                                        if(osr1.__xst !== __xsu){
                                                                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                                                                        }
                                                                        let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( osr1.__xva , {} );
                                                                        if(obj1.__xst !== __xsu){
                                                                            return({"__xst" : __xer ,"__xme" : 'conversion extrait page_modification1 ' + this.__ig1.nl2()});
                                                                        }
                                                                        liste_des_fonctions_pages1[cible][nom_de_la_fonction]=obj1.__xva;
                                                                        /* liste_des_fonctions_page_modifier1 */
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
                            }
                        }
                    }
                }
            }
        }
        /*
        */
        let liste_des_methodes_serveur_normalisees=[
            'actions_et_tests_apres_page_modifications',
            'tests_et_actions_apres_modifier',
            'actions_et_tests_avant_modifier',
            'test_avant_supprimer',
            'actions_apres_supprimer',
            'tests_avant_creer',
            'action_apres_creer',
            'actions_et_tests_apres_page_voir',
            'tests_avant_page_confirmation_supprimer',
            'modifier1',
            'page_modification1',
            'page_duplication1',
            'page_voir1',
            'supprimer1',
            'page_confirmation_supprimer1',
            'creer1',
            'page_creer1',
            'filtre1',
            'sous_liste2',
            'liste1',
            'constructor',
            'ajoute_criteres_sous_liste2',
            'traitements_apres_liste1'
        ];
        let liste_des_methodes_serveur_normalisees_present_ou_absent={};
        for( let i=0 ; i < liste_des_methodes_serveur_normalisees.length ; i++ ){
            liste_des_methodes_serveur_normalisees_present_ou_absent[liste_des_methodes_serveur_normalisees[i]]=0;
        }
        for(let i in this.#liste_des_methodes_desextraits[this.#nom_de_la_classe_générée2 + '_s.js']){
            let elem=this.#liste_des_methodes_desextraits[this.#nom_de_la_classe_générée2 + '_s.js'][i];
            if(liste_des_methodes_serveur_normalisees.includes( elem.nom_méthode )){
                /*
                  c'est une méthode générée automatiquement
                */
            }else{
                /*
                  c'est une autre méthode ajoutée
                */
                for(let j in tableau_des_extraits_serveur){
                    let elem2=tableau_des_extraits_serveur[j];
                    if(elem2.nom_methode_serveur === elem.nom_méthode){
                        src_serveur_js2+=elem2.src_js;
                    }
                }
                /*  */
            }
        }
        let extrait_trouve=-1;
        if(ref_update !== ''){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'actions_et_tests_apres_page_modifications'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_apres_page_modifications']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                if(contient_televersement === 1){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_apres_page_modifications']=1;
                    src_serveur_js2+='    /*\r\n';
                    src_serveur_js2+='      =============================================================================================================\r\n';
                    src_serveur_js2+='    */\r\n';
                    src_serveur_js2+='    async actions_et_tests_apres_page_modifications(mat , d , __xva_avant , __db1){\r\n';
                    src_serveur_js2+='        let m=await import( \'./__televersement2_s.js\' );\r\n';
                    src_serveur_js2+='        let o_telechargement2=new m[\'__televersement2\']( this.__ig1 );\r\n';
                    src_serveur_js2+='        let x=await o_telechargement2.recuperer_la_liste( __xva_avant[\'T0_' + champ_primaire + '\'] , \'' + table_de_reference + '\' , ' + chi_id_basedd_de_reference + ' , \'' + champ_primaire + '\' , __db1 );\r\n';
                    src_serveur_js2+='        if(x.__xst !== __xsu){\r\n';
                    src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : x.__xme});\r\n';
                    src_serveur_js2+='        }\r\n';
                    src_serveur_js2+='        this.__ig1.donnees_retournees[__xva][\'fichiers_televerses\']=x.__xva;\r\n';
                    src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
                    src_serveur_js2+='    }\r\n';
                }
            }
            /*
            */
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'tests_et_actions_apres_modifier'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['tests_et_actions_apres_modifier']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                /*#
                  src_serveur_js2+='    /'+'*\r\n';
                  src_serveur_js2+='      =============================================================================================================\r\n';
                  src_serveur_js2+='    *'+'/\r\n';
                  src_serveur_js2+='    async tests_et_actions_apres_modifier(mat , d , fo1 , __xva_avant , __db1){\r\n';
                  src_serveur_js2+='        return{__xst:__xsu};\r\n';
                  src_serveur_js2+='    }\r\n';
                */
            }
            /*
            */
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'actions_et_tests_avant_modifier'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_avant_modifier']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                /*#
                  src_serveur_js2+='    /'+'*\r\n';
                  src_serveur_js2+='      =============================================================================================================\r\n';
                  src_serveur_js2+='    *'+'/\r\n';
                  src_serveur_js2+='    async actions_et_tests_avant_modifier( mat , d , fo1 , __xva_avant , __db1 ){\r\n';
                  src_serveur_js2+='        return{__xst:__xsu};\r\n';
                  src_serveur_js2+='    }\r\n';
                */
            }
        }
        /*
        */
        if(ref_delete !== ''){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'test_avant_supprimer'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['test_avant_supprimer']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                if(contient_televersement === 1){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['test_avant_supprimer']=1;
                    src_serveur_js2+='    /*\r\n';
                    src_serveur_js2+='      =============================================================================================================\r\n';
                    src_serveur_js2+='    */\r\n';
                    src_serveur_js2+='    async test_avant_supprimer( mat , d , fo1 , __xva_avant , __db1 ){\r\n';
                    src_serveur_js2+='        let m=await import( \'./__televersement2_s.js\' );\r\n';
                    src_serveur_js2+='        let o_telechargement2=new m[\'__televersement2\']( this.__ig1 );\r\n';
                    src_serveur_js2+='        let x=await o_telechargement2.verifier_presence_fichiers_televerses( __xva_avant[\'T0_' + champ_primaire + '\'] , \'' + table_de_reference + '\' , ' + chi_id_basedd_de_reference + ' , __db1 );\r\n';
                    src_serveur_js2+='        return(x);\r\n';
                    src_serveur_js2+='    }\r\n';
                }
            }
            /*
            */
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'actions_apres_supprimer'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['actions_apres_supprimer']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                /*#
                  src_serveur_js2+='    /' + '*\r\n';
                  src_serveur_js2+='      =============================================================================================================\r\n';
                  src_serveur_js2+='    *' + '/\r\n';
                  src_serveur_js2+='    async actions_apres_supprimer( mat , d , fo1 , __xva_avant , __db1 ){\r\n';
                  src_serveur_js2+='        return{__xst:__xsu};\r\n';
                  src_serveur_js2+='    }\r\n';
                */
            }
        }
        /*
        */
        if(ref_insert !== ''){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'tests_avant_creer'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['tests_avant_creer']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                /*#
                  src_serveur_js2+='    /' + '*\r\n';
                  src_serveur_js2+='      =============================================================================================================\r\n';
                  src_serveur_js2+='    *' + '/\r\n';
                  src_serveur_js2+='    async tests_avant_creer( mat , d , fo1 , __db1 ){\r\n';
                  src_serveur_js2+='        return{__xst:__xsu};\r\n';
                  src_serveur_js2+='    }\r\n';
                */
            }
            /*
            */
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'action_apres_creer'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['action_apres_creer']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                /*#
                  src_serveur_js2+='    /' + '*\r\n';
                  src_serveur_js2+='      =============================================================================================================\r\n';
                  src_serveur_js2+='    *' + '/\r\n';
                  src_serveur_js2+='    async action_apres_creer( mat , d , nouvel_id , fo1 , __db1 ){\r\n';
                  src_serveur_js2+='        return{__xst:__xsu};\r\n';
                  src_serveur_js2+='    }\r\n';
                */
            }
        }
        if(est_une_grandeur !== 1){
            if(pour_sous_liste_uniquement === 0){
                extrait_trouve=-1;
                for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                    if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'actions_et_tests_apres_page_voir'){
                        liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_apres_page_voir']=1;
                        extrait_trouve=i;
                        break;
                    }
                }
                if(extrait_trouve >= 0){
                    src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
                }else{
                    /*#
                      src_serveur_js2+='    /' + '*\r\n';
                      src_serveur_js2+='      =============================================================================================================\r\n';
                      src_serveur_js2+='    *' + '/\r\n';
                      src_serveur_js2+='    async actions_et_tests_apres_page_voir( mat , d , __xva_avant , __db1 ){\r\n';
                      src_serveur_js2+='        return{__xst:__xsu};\r\n';
                      src_serveur_js2+='    }\r\n';
                    */
                }
                if(ref_delete !== ''){
                    extrait_trouve=-1;
                    for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                        if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'tests_avant_page_confirmation_supprimer'){
                            liste_des_methodes_serveur_normalisees_present_ou_absent['tests_avant_page_confirmation_supprimer']=1;
                            extrait_trouve=i;
                            break;
                        }
                    }
                    if(extrait_trouve >= 0){
                        src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
                    }else{
                        /*#
                          src_serveur_js2+='    /' + '*\r\n';
                          src_serveur_js2+='      =============================================================================================================\r\n';
                          src_serveur_js2+='    *' + '/\r\n';
                          src_serveur_js2+='    async tests_avant_page_confirmation_supprimer( mat , d , __xva_avant , __db1 ){\r\n';
                          src_serveur_js2+='        return{__xst:__xsu};\r\n';
                          src_serveur_js2+='    }\r\n';
                        */
                    }
                }
            }
        }
        /*
          modules importés dans le source
        */
        if(this.client_cht_import_module_rev_source !== null && this.client_cht_import_module_rev_source.trim() !== ''){
            let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( this.client_cht_import_module_rev_source , {} );
            if(obj1.__xst !== __xsu){
                return({
                        "__xst" : __xer ,
                        "__xme" : ' erreur de conversion de la définition des imports des modules dans le source client ' + this.__ig1.nl2()
                    });
            }
            src_client2+='\r\n' + obj1.__xva;
        }
        /*
          
        */
        src_client2+='class ' + this.#nom_de_la_classe_générée2 + '{\n';
        src_client2+='    /*\n';
        src_client2+='      ref_liste_ecran=' + ref_liste_ecran + ';\n';
        src_client2+='      ref_select=' + ref_select + ';\n';
        src_client2+='      ref_insert=' + ref_insert + ';\n';
        src_client2+='      ref_update=' + ref_update + ';\n';
        src_client2+='      ref_delete=' + ref_delete + ';\n';
        if(pour_sous_liste_uniquement !== 0){
            src_client2+='      pour_sous_liste_uniquement=' + pour_sous_liste_uniquement + ';\n';
        }
        if(masquer_le_bouton_modifier_et_retour !== 0){
            src_client2+='      masquer_le_bouton_modifier_et_retour=' + masquer_le_bouton_modifier_et_retour + ';\n';
        }
        if(masquer_le_bouton_modifier1 !== 0){
            src_client2+='      masquer_le_bouton_modifier1=' + masquer_le_bouton_modifier1 + ';\n';
        }
        if(sans_bouton_dupliquer1 !== 0){
            src_client2+='      sans_bouton_dupliquer1=' + sans_bouton_dupliquer1 + ';\n';
        }
        if(masquer_le_bouton_ajouter_et_retour !== 0){
            src_client2+='      masquer_le_bouton_ajouter_et_retour=' + masquer_le_bouton_ajouter_et_retour + ';\n';
        }
        if(masquer_le_bouton_ajouter_seulement !== 0){
            src_client2+='      masquer_le_bouton_ajouter_seulement=' + masquer_le_bouton_ajouter_seulement + ';\n';
        }
        if(est_une_grandeur !== 0){
            src_client2+='      est_une_grandeur=' + est_une_grandeur + ';\n';
        }
        if(avec_page_voir1 !== 0){
            src_client2+='      avec_page_voir1=' + avec_page_voir1 + ';\n';
        }
        if(avec_creer_et_dupliquer1 !== 0){
            src_client2+='      avec_creer_et_dupliquer1=' + avec_creer_et_dupliquer1 + ';\n';
        }
        if(puiser_avec !== 2){
            src_client2+='      puiser_avec=' + puiser_avec + ';\n';
        }
        src_client2+='    */\n';
        src_client2+='    moi=\'' + this.#nom_de_la_classe_générée2 + '\';\r\n';
        src_client2+='    DUN_DUNE_ELEMENT_GERE = \'' + def_table.meta.distinction_pour_isad + '\';\r\n';
        src_client2+='    LISTE_DES_ELEMENTS_GERES = \'' + def_table.meta.distinction_pour_liste + '\';\r\n';
        src_client2+='    __ig1=null;\r\n';
        src_client2+='    /*\r\n';
        src_client2+='      filtres liste\r\n';
        src_client2+='    */\r\n';
        if(pour_sous_liste_uniquement === 1 && est_une_grandeur === 1){
        }else{
            src_client2+='    tableau_des_filtres={\r\n';
            if(pour_sous_liste_uniquement === 1){
                src_client2+='        "sous_liste2" : {\r\n';
            }else{
                src_client2+='        "liste1" :{\r\n';
            }
            src_client2+='          __num_page:{"nom" : \'__num_page\' ,"taille" : 9,"défaut" : 0 ,"masqué" : true},\r\n';
            let tableau_de_champ_texte_associés=[];
            let liste_des_entetes_distants_deja_pris=[];
            for(let i in liste_des_champs_condition_liste_ecran){
                let el=liste_des_champs_condition_liste_ecran[i];
                let nom_du_champ=el.nom_du_champ;
                let taille=champ_primaire === el.nom_du_champ && el.préfixe_du_champ === 'T0' ? ( 12 ) : ( 8 );
                if(tableau_de_champ_texte_associés.includes( i )){
                    continue;
                }
                try{
                    let cle_Tn=i.substr( 0 , i.indexOf( '_' ) );
                    if(!liste_de_tables_liste_ecran.hasOwnProperty( cle_Tn )){
                        console.log( '%c dans les filtres pour la liste, le champ "' + i + '" n\'est pas pris en compte est c\'est normal 1' , 'background:lightgreen;color:red;' );
                        continue;
                    }
                    if(el.préfixe_du_champ === 'T0'){
                        liste_des_champs_condition_liste_ecran[i]['dans_filtre']=true;
                        if(est_une_grandeur === 1
                               && el.champ_dans_la_base.hasOwnProperty( 'table_mere' )
                               && el.champ_dans_la_base.table_mere !== ''
                        ){
                            /*
                            */
                        }else{
                            let rerefence_a_une_grandeur=null;
                            let champ_texte_associé='';
                            if(el.champ_dans_la_base.hasOwnProperty( 'table_mere' ) && el.champ_dans_la_base.table_mere === 'tbl_grandeurs'){
                                rerefence_a_une_grandeur={};
                                if(!el.champ_dans_la_base.meta.hasOwnProperty( 'chi_id_parametre' )
                                       || !this.__ig1.est_num( el.champ_dans_la_base.meta.chi_id_parametre )
                                ){
                                    return({"__xst" : __xer ,"__xme" : 'le champ "chi_id_parametre" n\'est pas bien spécifié au niveau de la base ' + this.__ig1.nl2()});
                                }
                                rerefence_a_une_grandeur['chi_id_parametre']=el.champ_dans_la_base.meta.chi_id_parametre;
                                rerefence_a_une_grandeur['table_mere']=el.champ_dans_la_base.table_mere;
                                rerefence_a_une_grandeur['puiser_avec']='grandeurs' + puiser_avec;
                                for(let j in liste_de_tables_liste_ecran){
                                    if(el.champ_dans_la_base.table_mere === liste_de_tables_liste_ecran[j].nom_de_la_table){
                                        let la_table=liste_de_tables_liste_ecran[j];
                                        if(el.nom_du_champ === la_table.champ_contrainte2){
                                            champ_texte_associé=la_table.alias + '_chp_cle_grandeur';
                                        }
                                    }
                                }
                            }
                            let nom=el.champ_dans_la_base.meta.nom_bref_du_champ;
                            src_client2+='            "' + i + '" : {';
                            if(rerefence_a_une_grandeur !== null){
                                src_client2+='            /' + '*  *' + '/';
                            }
                            src_client2+='"nom" : \'' + nom + this.__ig1.fi3( el.libelle_selection ) + '\' , ';
                            if( typeof el.champ_dans_la_base.longueur_du_champ === 'number' && el.champ_dans_la_base.longueur_du_champ < 5){
                                src_client2+='"taille" : ' + el.champ_dans_la_base.longueur_du_champ + ' , ';
                            }else{
                                src_client2+='"taille" : 9 , ';
                            }
                            src_client2+='"défaut" : \'\' , ';
                            src_client2+='"masqué" : false , ';
                            if(rerefence_a_une_grandeur !== null){
                                src_client2+='"rerefence_a_une_grandeur" : ' + JSON.stringify( rerefence_a_une_grandeur ) + ' , ';
                            }
                            if(false && champ_texte_associé !== ''){
                                src_client2+='"champ_texte_associé" : "' + champ_texte_associé + '" , ';
                                src_client2+='"champ_libelle_associé" : "' + champ_texte_associé + '_libelle" , ';
                                tableau_de_champ_texte_associés.push( champ_texte_associé );
                            }
                            if(el.champ_dans_la_base.genre_objet_du_champ.chi_id_genre === 5
                                   || el.champ_dans_la_base.genre_objet_du_champ.chi_id_genre === 25
                            ){
                                src_client2+='"genre" : ' + el.champ_dans_la_base.genre_objet_du_champ.chi_id_genre + ' , ';
                            }
                            src_client2+='},\r\n';
                        }
                    }else{
                        /*
                          dans la requete 145 on a un critère
                          pas_dans(champ(`T1`,`chx_acces_autorisation`),:acces_pas_dans)
                          et le nom de la variable ne commence pas par Tn_
                          c'est donc une variable à ne pas prendre en compte
                        */
                        if(liste_de_tables_liste_ecran.hasOwnProperty( cle_Tn )){
                            let la_table_liste_ecran=liste_de_tables_liste_ecran[cle_Tn];
                            let nom_de_la_table_mere=liste_de_tables_liste_ecran[cle_Tn].nom_de_la_table;
                            if(el.champ_dans_la_base === null){
                                debugger;
                                src_client2+='            "' + el.préfixe_du_champ + '_' + el.nom_du_champ + '" : {';
                                src_client2+='"nom" : \'nom\' ,';
                                src_client2+='"taille" : 9 ,';
                                src_client2+='"défaut" : \'\' ,';
                                src_client2+='"masqué" : false ,';
                                src_client2+='},\r\n';
                            }else{
                                let rerefence_a_une_grandeur=null;
                                let nom_affiche='';
                                if(nom_affiche === ''){
                                    if(liste_des_entetes_distants_deja_pris.includes( el.champ_dans_la_base.meta.entete_distant_du_champ )){
                                        let contrainte=liste_de_tables_liste_ecran[cle_Tn];
                                        if(contrainte['base_numerique'] === chi_id_basedd_de_reference){
                                            let champ_contrainte2=contrainte['champ_contrainte2'];
                                            nom_affiche='[n] ' + this.#obj_bdd[table_de_reference].champs[contrainte['champ_contrainte2']].meta.nom_bref_du_champ;
                                        }
                                    }
                                    if(nom_affiche === ''){
                                        if(el.champ_dans_la_base.meta.entete_distant_du_champ === undefined){
                                            return({"__xst" : __xer ,"__xme" : ' l\'entete distant du champ ' + el.nom_du_champ + ' doit être spécifié'});
                                        }
                                        nom_affiche=el.champ_dans_la_base.meta.entete_distant_du_champ;
                                    }
                                    liste_des_entetes_distants_deja_pris.push( el.champ_dans_la_base.meta.entete_distant_du_champ );
                                }
                                if(table_de_reference === liste_de_tables_liste_ecran[cle_Tn].nom_de_la_table){
                                    nom_affiche+=' parent';
                                }
                                /*
                                  let nom=el.champ_dans_la_base.meta.nom_bref_du_champ;
                                  nom+=' ' + this.#obj_bdd[nom_de_la_table_mere].meta.permet_la_gestion_de;
                                */
                                liste_des_champs_condition_liste_ecran[i]['dans_filtre']=true;
                                src_client2+='            "' + i + '" : {';
                                src_client2+='"nom" : \'' + nom_affiche + '\' ,';
                                /* ' + taille + ' */
                                src_client2+='"taille" : 9 ,';
                                src_client2+='"défaut" : \'\' ,';
                                src_client2+='"masqué" : false ,';
                                if(el.champ_dans_la_base.genre_numerique_du_champ === 5 || el.champ_dans_la_base.genre_numerique_du_champ === 25){
                                    src_client2+='"genre" : ' + el.champ_dans_la_base.genre_numerique_du_champ + ' , ';
                                }
                                if(rerefence_a_une_grandeur !== null){
                                    src_client2+='"rerefence_a_une_grandeur" : ' + JSON.stringify( rerefence_a_une_grandeur ) + ' , ';
                                }
                                src_client2+='},\r\n';
                            }
                        }else{
                            console.log( '%c dans les filtres pour la liste, le champ "' + i + '" n\'est pas pris en compte est c\'est normal 2' , 'background:lightgreen;color:red;' );
                        }
                    }
                }catch(e){
                    console.log( e.stack );
                    debugger;
                }
            }
            src_client2+='        },\r\n';
            let afficher_sous_liste2=true;
            if(sans_sous_liste2 === 1){
                afficher_sous_liste2=false;
            }
            if(pour_sous_liste_uniquement === 1){
                afficher_sous_liste2=false;
            }
            if(afficher_sous_liste2 === true){
                tableau_de_champ_texte_associés=[];
                if(des_champs_sont_references_dans_une_autre_table === true){
                    src_client2+='        "sous_liste2" : {\r\n';
                    src_client2+='          __num_page:{"défaut" : 0 ,"masqué" : true ,"nom" : \'__num_page\' ,"taille" : 9},\r\n';
                    for(let i in liste_des_champs_condition_liste_ecran){
                        if(tableau_de_champ_texte_associés.includes( i )){
                            continue;
                        }
                        let cle_Tn=i.substr( 0 , i.indexOf( '_' ) );
                        if(!liste_de_tables_liste_ecran.hasOwnProperty( cle_Tn )){
                            console.log( '%c dans les filtres pour la liste, le champ "' + i + '" n\'est pas pris en compte est c\'est normal 3' , 'background:lightgreen;color:red;' );
                            continue;
                        }
                        let el=liste_des_champs_condition_liste_ecran[i];
                        /*
                          if(i === 'T0_chi_id_source2'){
                          // el.libelle_selection
                          debugger
                          }
                        */
                        let taille=champ_primaire === el.nom_du_champ && el.préfixe_du_champ === 'T0' ? ( 12 ) : ( 8 );
                        if(el.préfixe_du_champ === 'T0'){
                            if(est_une_grandeur === 1
                                   && el.champ_dans_la_base.hasOwnProperty( 'table_mere' )
                                   && el.champ_dans_la_base.table_mere !== ''
                            ){
                                /*
                                */
                            }else{
                                /*
                                  let nom=el.champ_dans_la_base.meta.nom_bref_du_champ;
                                */
                                let rerefence_a_une_grandeur=null;
                                let champ_texte_associé='';
                                if(el.champ_dans_la_base.hasOwnProperty( 'table_mere' ) && el.champ_dans_la_base.table_mere === 'tbl_grandeurs'){
                                    rerefence_a_une_grandeur={};
                                    if(!el.champ_dans_la_base.meta.hasOwnProperty( 'chi_id_parametre' )
                                           || !this.__ig1.est_num( el.champ_dans_la_base.meta.chi_id_parametre )
                                    ){
                                        debugger;
                                        return({"__xst" : __xer ,"__xme" : 'le champ "chi_id_parametre" n\'est pas bien spécifié au niveau de la base ' + this.__ig1.nl2()});
                                    }
                                    rerefence_a_une_grandeur['chi_id_parametre']=el.champ_dans_la_base.meta.chi_id_parametre;
                                    rerefence_a_une_grandeur['table_mere']=el.champ_dans_la_base.table_mere;
                                    for(let j in liste_de_tables_liste_ecran){
                                        if(el.champ_dans_la_base.table_mere === liste_de_tables_liste_ecran[j].nom_de_la_table){
                                            let la_table=liste_de_tables_liste_ecran[j];
                                            if(el.nom_du_champ === la_table.champ_contrainte2){
                                                champ_texte_associé=la_table.alias + '_chp_cle_grandeur';
                                            }
                                        }
                                    }
                                }
                                let nom='';
                                liste_des_champs_condition_liste_ecran[i]['dans_filtre']=true;
                                src_client2+='          "' + i + '" : {';
                                src_client2+='"défaut" : \'\' ,';
                                src_client2+='"masqué" : false,';
                                src_client2+='"nom" : \'' + el.champ_dans_la_base.meta.nom_bref_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + el.libelle_selection + '\' ,';
                                /* ' + taille + ' */
                                src_client2+='"taille" : 9 ,';
                                if(rerefence_a_une_grandeur !== null){
                                    src_client2+='"rerefence_a_une_grandeur" : ' + JSON.stringify( rerefence_a_une_grandeur ) + ' , ';
                                }
                                if(champ_texte_associé !== ''){
                                    src_client2+='"champ_texte_associé" : "' + champ_texte_associé + '" , ';
                                    src_client2+='"champ_libelle_associé" : "' + champ_texte_associé + '_libelle" , ';
                                    tableau_de_champ_texte_associés.push( champ_texte_associé );
                                }
                                if(el.champ_dans_la_base.genre_objet_du_champ.chi_id_genre === 5
                                       || el.champ_dans_la_base.genre_objet_du_champ.chi_id_genre === 25
                                ){
                                    src_client2+='"genre" : ' + el.champ_dans_la_base.genre_objet_du_champ.chi_id_genre + ' , ';
                                }
                                src_client2+='},\r\n';
                            }
                        }else{
                            let la_table_liste_ecran=liste_de_tables_liste_ecran[cle_Tn];
                            let nom_de_la_table_mere=liste_de_tables_liste_ecran[cle_Tn].nom_de_la_table;
                            if(el.champ_dans_la_base === null){
                                /*
                                  le champ fait référence à une table dans une autre base
                                  exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                                  que le champ commercial fait référence la table "utilisateur"
                                */
                            }else{
                                let nom_affiche='';
                                let rerefence_a_une_grandeur=null;
                                let est_reference_a_une_grandeur=false;
                                if(nom_affiche === ''){
                                    nom_affiche=el.champ_dans_la_base.meta.entete_distant_du_champ;
                                }
                                if(table_de_reference === liste_de_tables_liste_ecran[cle_Tn].nom_de_la_table){
                                    nom_affiche+=' parent';
                                }
                                liste_des_champs_condition_liste_ecran[i]['dans_filtre']=true;
                                src_client2+='          "' + i + '" : {';
                                src_client2+='"défaut" : \'\' ,';
                                src_client2+='"masqué" : false ,';
                                src_client2+='"nom" : \'' + nom_affiche + '\' ,';
                                /* ' + taille + ' */
                                src_client2+='"taille" : 9';
                                src_client2+='},\r\n';
                            }
                        }
                    }
                    src_client2+='        }\r\n';
                }
            }
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='    */\r\n';
            src_client2+='    filtres={};\r\n';
            src_client2+='    __variables_module={};\r\n';
            if(pour_sous_liste_uniquement === 0){
                src_client2+='    vv_ecran_liste_boutons_avant=\'\';\r\n';
            }
            if(pour_sous_liste_uniquement === 0){
                src_client2+='    __champs_sortie_pour_tri1={\r\n';
                for(let i in liste_des_champs_condition_liste_ecran){
                    let elt=liste_des_champs_condition_liste_ecran[i];
                    src_client2+='     \'`' + elt.préfixe_du_champ + '`.`' + elt.nom_du_champ + '`\' : \'' + elt.champ_dans_la_base.meta.nom_bref_du_champ.replace( /\\/g , '\\\\' ).replace( /\\\'/g , '\\\'' ) + '\',\r\n';
                    /*
                      src_client2+='     \'`T0`.`fld_nom_client`\' : \'nom\' ,\r\n';
                      src_client2+='     \'`T0`.`fld_pays_client`\' : \'pays\' ,\r\n';
                      src_client2+='     \'`T0`.`fld_type_client`\' : \'type\' ,\r\n';
                      src_client2+='     \'`T0`.`fld_domaine_client`\' : \'domaine\'\r\n';
                    */
                }
                src_client2+='    };\r\n';
            }
        }
        let liste_des_methodes_client_normalisees=[
            'f1',
            'modifier1',
            'verifier_modifier1',
            'page_modification1',
            'page_confirmation_supprimer1',
            'page_voir1',
            'page_duplication1',
            'verifier_creer1',
            'page_creer1',
            'filtre1',
            'zones_filtres1',
            'aller_a_la_page',
            'supprimer1',
            'creer1',
            'liste1',
            'sous_liste2',
            'zones_sous_liste2',
            'entree_module',
            'zones_liste1',
            'constructor',
            'liste_des_boutons_action1',
            'afficher_le_contenu_sous_pg_modif1',
            'afficher_le_contenu_sous_pg_voir1'
        ];
        for(let i in this.#liste_des_methodes_desextraits[this.#nom_de_la_classe_générée2 + '_c.js']){
            let elem=this.#liste_des_methodes_desextraits[this.#nom_de_la_classe_générée2 + '_c.js'][i];
            if(liste_des_methodes_client_normalisees.includes( elem.nom_méthode )){
                /*
                  c'est une méthode générée automatiquement
                */
            }else{
                /*
                  c'est une autre méthode ajoutée
                */
                for(let j in tableau_des_extraits_client){
                    let elem2=tableau_des_extraits_client[j];
                    if(elem2.nom_methode_client === elem.nom_méthode){
                        src_client2+=elem2.src_js;
                    }
                }
                /*  */
            }
        }
        let les_conversions_update1='';
        let les_conversions_create1='';
        let les_tests_standarts_modifier_update_client1='';
        let les_tests_particuliers_modifier_update_client1='';
        let les_tests_particuliers_modifier_update_serveur1='';
        let les_tests_standarts_creer1='';
        let les_tests_particuliers_client_creer2='';
        let les_tests_particuliers_serveur_creer2='';
        extrait_trouve=-1;
        for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
            if(tableau_des_extraits_client[i].nom_methode_client === 'f1'){
                extrait_trouve=i;
                break;
            }
        }
        if(est_une_grandeur === 1){
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    selectionner_une_grandeur_sous_liste2( mat , d ){\r\n';
            src_client2+='        return(this.__ig1.__fnt1.generique_selectionner_une_grandeur_sous_liste2( mat , d ));\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    obtenir_les_grandeurs_pour_sous_liste2( mat , d , le_colis ){\r\n';
            src_client2+='        return(this.__ig1.__fnt1.generique_obtenir_les_grandeurs_pour_sous_liste2( mat , d , le_colis , this ));\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    selectionner_des_grandeur_de_la_liste_pour_le_filtre( mat , d ){\r\n';
            src_client2+='        return(this.__ig1.__fnt1.generique_selectionner_des_grandeur_de_la_liste_pour_le_filtre( mat , d ));\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='      UNE grandeurs quand on est sur une zone filtre\r\n';
            src_client2+='    */\r\n';
            src_client2+='    selectionner_une_grandeur_de_la_liste_pour_le_filtre( mat , d ){\r\n';
            src_client2+='        return(this.__ig1.__fnt1.generique_selectionner_une_grandeur_de_la_liste_pour_le_filtre( mat , d ));\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='      PLUSIEURS grandeurs quand on est sur une zone filtre\r\n';
            src_client2+='    *' + '/\r\n';
            src_client2+='    obtenir_les_grandeurs_pour_filtre_liste2( mat , d , le_colis1=null ){\r\n';
            src_client2+='        return(this.__ig1.__fnt1.generique_obtenir_les_grandeurs_pour_filtre_liste2( mat , d , le_colis1 , this ));\r\n';
            src_client2+='    }\r\n';
        }
        if(extrait_trouve >= 0){
            src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
        }else{
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    f1( mat , d , le_colis1=null ){\r\n';
            src_client2+='        switch(mat[d][1]){\r\n';
            src_client2+='         case \'xxxxx\':\r\n';
            src_client2+='             /*';
            src_client2+='             this.__ig1.fermer_la_sous_fenetre();\r\n';
            src_client2+='             this.entree_module( null );\r\n';
            src_client2+='             */';
            src_client2+='             break;\r\n';
            src_client2+='         default:\r\n';
            src_client2+='            return({"__xst" : __xer ,"__xme" : \'dans l\\\'interface client "\' + mat[d][1] + \'" n\\\'est pas traitée ou bien comporte une erreur\'});\r\n';
            src_client2+='        }\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
        }
        let liste_des_grandeurs_initialisees=null;
        for(let i in this.#obj_bdd[table_de_reference].champs){
            let elem=this.#obj_bdd[table_de_reference].champs[i];
            if(elem.table_mere === 'tbl_grandeurs' && elem.valeur_par_defaut !== ''){
                if(liste_des_grandeurs_initialisees === null){
                    liste_des_grandeurs_initialisees={};
                }
                liste_des_grandeurs_initialisees[i]=elem;
            }
        }
        extrait_trouve=-1;
        for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
            if(tableau_des_extraits_client[i].nom_methode_client === 'constructor'){
                extrait_trouve=i;
                break;
            }
        }
        if(extrait_trouve >= 0){
            src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
        }else{
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    constructor( mat , d , __ig1 ){\r\n';
            src_client2+='        this.__ig1=__ig1;\r\n';
            if(pour_sous_liste_uniquement === 1 && est_une_grandeur === 1){
            }else{
                src_client2+='        for(let i in this.tableau_des_filtres){\r\n';
                src_client2+='            this.filtres[i]={};\r\n';
                src_client2+='            for(let j in this.tableau_des_filtres[i]){\r\n';
                src_client2+='              this.filtres[i][j]=this.tableau_des_filtres[i][j].défaut;\r\n';
                src_client2+='            }\r\n';
                src_client2+='        }\r\n';
                if(pour_sous_liste_uniquement === 1){
                    src_client2+='        let aa=sessionStorage.getItem( this.__ig1.cle_lst0 + \'_\' + this.moi );\r\n';
                    src_client2+='        if(aa !== null){\r\n';
                    src_client2+='            let jso=JSON.parse( aa );\r\n';
                    src_client2+='            for(let i in this.tableau_des_filtres.sous_liste2){\r\n';
                    src_client2+='                this.filtres.sous_liste2[i]=jso[i]??this.tableau_des_filtres.sous_liste2[i].défaut;\r\n';
                    src_client2+='            }\r\n';
                    src_client2+='        }else{\r\n';
                    src_client2+='            sessionStorage.setItem( this.__ig1.cle_lst0 + \'_\' + this.moi , JSON.stringify( {"filtres" : this.filtres} ) );\r\n';
                    src_client2+='        }\r\n';
                }else{
                    src_client2+='        let aa=sessionStorage.getItem( this.__ig1.cle_lst0 + \'_\' + this.moi + \'_liste1\' );\r\n';
                    src_client2+='        if(aa !== null){\r\n';
                    src_client2+='            let jso=JSON.parse( aa );\r\n';
                    src_client2+='            for(let i in this.tableau_des_filtres.liste1){\r\n';
                    src_client2+='              this.filtres.liste1[i]=jso[i]??this.tableau_des_filtres.liste1[i].défaut;;\r\n';
                    src_client2+='            }\r\n';
                    src_client2+='        }\r\n';
                }
                if(pour_sous_liste_uniquement === 0){
                    if(ref_insert === ''){
                        src_client2+='        /*\r\n';
                    }
                    src_client2+='        this.vv_ecran_liste_boutons_avant+=';
                    src_client2+='\'<button class="yy_svg1 yy__xif" rev_clic1="';
                    if(avec_creer_et_dupliquer1 === 1){
                        src_client2+='pm1(m1(n1(\'+this.moi+\'),f1(page_creer1())))';
                    }else{
                        src_client2+='m1(n1(\'+this.moi+\'),f1(page_creer1()))';
                    }
                    src_client2+='" title="création\'+this.DUN_DUNE_ELEMENT_GERE +\'" >\' + this.__ig1.les_svg.nouveau_document + \'</button>\';\r\n';
                    if(ref_insert === ''){
                        src_client2+='        */\r\n';
                    }
                }
            }
            src_client2+='    }\r\n';
        }
        if(ref_update !== '' && ref_select !== ''){
            /*  */
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
                if(tableau_des_extraits_client[i].nom_methode_client === 'afficher_le_contenu_sous_pg_modif1'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
            }else{
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    afficher_le_contenu_sous_pg_modif1( mat , d , le_colis1=null ){\r\n';
                src_client2+='        let o1=\'\';\r\n';
                src_client2+='        if(o1 !== \'\'){\r\n';
                src_client2+='            o1+=\'<div class="yy__bdp1"></div>\';\r\n';
                src_client2+='        }\r\n';
                src_client2+='        this.__ig1.maj_htm2( \'vv_ecran_modification_zone_complement\' , o1 );\r\n';
                src_client2+='    }\r\n';
            }
            /*  */
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    verifier_modifier1( mat , d , données ){\r\n';
            src_client2+='        if(this.__ig1.stockage_local.aspect[\'--supprimer_les_messages_affiches_lors_d_un_envoi_de_colis\'].valeur === 1){\r\n';
            src_client2+='            this.__ig1.supprimer_les_messages();\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let retour_a_la_liste=\'\';\r\n';
            src_client2+='        const l01=mat.length;\r\n';
            src_client2+='        for(let i=d+1;i<l01;i=mat[i][12]){\r\n';
            src_client2+='            if(mat[i][1]===\'retour_a_la_liste\' && mat[i][2]===\'f\' ){\r\n';
            src_client2+='                retour_a_la_liste=\'retour_a_la_liste()\';\r\n';
            src_client2+='            }\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let co1=données.__co1;\r\n';
            src_client2+='        let fo1=données.__fo1[co1];\r\n';
            var liste_des_conversions_modification=[];
            for( let i=0 ; i < liste_des_champs_update.length ; i++ ){
                let nom_du_champ=liste_des_champs_update[i].nom_du_champ;
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_update[i].on_affecte_une_formule === 1){
                    continue;
                }
                if(liste_des_champs_update[i].nom_variable_session !== ''){
                    continue;
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                    continue;
                }
                liste_des_conversions_modification.push( obj_champ );
            }
            les_conversions_update1+='            {nc : "id1" , nz : \'' + champ_primaire + '\' , m : \'une erreur système est survenue sur le champ "identifiant"\'},\r\n';
            if(liste_des_conversions_modification.length > 0){
                /*
                  les_conversions_update1+='        fo1.' + champ_primaire + '=fo1.' + champ_primaire + ' === \'\'?null:parseInt( fo1.' + champ_primaire + ' , 10 );\r\n';
                */
                for( let i=0 ; i < liste_des_conversions_modification.length ; i++ ){
                    let vpd=null;
                    if(liste_des_conversions_modification[i].hasOwnProperty( 'valeur_par_defaut' )){
                        if(liste_des_conversions_modification[i].valeur_par_defaut.toUpperCase() === 'NULL'){
                            vpd=null;
                        }else{
                            vpd=liste_des_conversions_modification[i].valeur_par_defaut;
                        }
                    }else{
                        vpd=undefined;
                    }
                    let nom_du_champ=liste_des_conversions_modification[i].nom_du_champ;
                    if(liste_des_conversions_modification[i].espece_du_champ === 'INTEGER'){
                        les_conversions_update1+='    {';
                        les_conversions_update1+='"nc" : "entier1" ,';
                        les_conversions_update1+='"nz" : \'' + liste_des_conversions_modification[i].nom_du_champ + '\' ,';
                        les_conversions_update1+='"vpd" : ' + vpd + ' ,';
                        les_conversions_update1+='"lib" : \'' + liste_des_conversions_modification[i].meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'';
                        les_conversions_update1+='},\r\n';
                    }else if(liste_des_conversions_modification[i].espece_du_champ === 'FLOAT'){
                        les_conversions_update1+='    {';
                        les_conversions_update1+='"nc" : "float1" ,';
                        les_conversions_update1+='"nz" : \'' + liste_des_conversions_modification[i].nom_du_champ + '\' ,';
                        les_conversions_update1+='"vpd" : ' + vpd + ' , ';
                        les_conversions_update1+='"lib" : \'' + liste_des_conversions_modification[i].meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'';
                        les_conversions_update1+='},\r\n';
                    }else if(liste_des_conversions_modification[i].espece_du_champ === 'DECIMAL'){
                        les_conversions_update1+='    {';
                        les_conversions_update1+='"nc" : "decim1" ,';
                        les_conversions_update1+='"nz" : \'' + liste_des_conversions_modification[i].nom_du_champ + '\' ,';
                        les_conversions_update1+='"vpd" : ' + vpd + ' ,';
                        les_conversions_update1+='"ldc" : \'' + liste_des_conversions_modification[i].longueur_du_champ + '\' ,';
                        les_conversions_update1+='"lib" : \'' + liste_des_conversions_modification[i].meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'';
                        les_conversions_update1+='},\r\n';
                    }
                }
            }
            if(les_conversions_update1 !== ''){
                src_client2+='        let __les_convertions=[\r\n';
                src_client2+='            /*  */';
                src_client2+=les_conversions_update1;
                src_client2+='        ];\r\n';
                src_client2+='        let __obj_convertions=this.__ig1.__fnt1.convertir_les_zonnes_saisies( __les_convertions , fo1 );\r\n';
                src_client2+='        if(__obj_convertions.__xst !== __xsu){\r\n';
                src_client2+='            return(__obj_convertions);\r\n';
                src_client2+='        }\r\n';
                src_client2+='        /* conversion des données numériques verifier_modifier fin */\r\n';
            }
            for( let i=0 ; i < liste_des_champs_update.length ; i++ ){
                let nom_du_champ=liste_des_champs_update[i].nom_du_champ;
                /* liste_des_champs_insert */
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_update[i].nom_variable_session !== ''){
                    continue;
                }
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                }else{
                    /* if(obj_champ.genre_objet_du_champ.che_est_obligatoire_genre === 1 || obj_champ.hasOwnProperty('non_nulle') && obj_champ.non_nulle===true ){ */
                    if(obj_champ.non_nulle === true){
                        if(obj_champ.genre_objet_du_champ.che_est_parmis_genre === 1){
                            /*
                              le test "parmis" est fait plus bas
                            */
                        }else{
                            if(obj_champ.espece_du_champ === 'VARCHAR'){
                                les_tests_standarts_modifier_update_client1+='{ nt : \'non_vide1\' , nz : "' + nom_du_champ + '" , lib : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\',"ldc" : \'' + (obj_champ.longueur_du_champ === undefined ? ( '' ) : ( obj_champ.longueur_du_champ )) + '\'},\r\n';
                            }else{
                                les_tests_standarts_modifier_update_client1+='{ nt : \'non_vide1\' , nz : "' + nom_du_champ + '" , lib : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'},\r\n';
                            }
                        }
                    }
                    if(obj_champ.genre_numerique_du_champ === 5){
                        les_tests_standarts_modifier_update_client1+='{ nt : \'zero_un1\' , nz : "' + nom_du_champ + '" , lib : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'},\r\n';
                    }else if(obj_champ.genre_numerique_du_champ === 25){
                        les_tests_standarts_modifier_update_client1+='{ nt : \'null_zero_un1\' , nz : "' + nom_du_champ + '" , lib : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'},\r\n';
                    }else{
                        if(obj_champ.genre_objet_du_champ.che_est_parmis_genre === 1){
                            let objt0=this.__ig1.__rev1.rev_tm( obj_champ.genre_objet_du_champ.cht_parmis_genre , true );
                            if(objt0.__xst !== __xsu){
                                return({"__xst" : __xer ,"__xme" : 'erreur de conversion de cht_parmis_genre ' + this.__ig1.nl2()});
                            }
                            let mat0=objt0.__xva;
                            let tab0=[];
                            let l01=mat0.length;
                            les_tests_standarts_modifier_update_client1+='        {';
                            les_tests_standarts_modifier_update_client1+='"nt" : \'parmis1\' ,';
                            les_tests_standarts_modifier_update_client1+='"nz" : "' + nom_du_champ + '" ,';
                            les_tests_standarts_modifier_update_client1+='"lib" : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\' ,';
                            let les_tests_modifier_tab='';
                            let nb_tab=0;
                            for( let j=1 ; j < l01 ; j=mat0[j][12] ){
                                if(mat0[j][2] === 'c' && mat0[j][8] === 0){
                                    nb_tab++;
                                    if(mat0[j][4] === 0){
                                        /* constante */
                                        les_tests_modifier_tab+='' + mat0[j][1] + ' ,\r\n';
                                    }else if(mat0[j][4] === 1 || mat0[j][4] === 0){
                                        /* apostrophe ou constante */
                                        les_tests_modifier_tab+='\'' + mat0[j][1] + '\' ,\r\n';
                                    }else if(mat0[j][4] === 3){
                                        /* guillemet */
                                        les_tests_modifier_tab+='"' + mat0[j][1] + '" ,\r\n';
                                    }else if(mat0[j][4] === 2){
                                        les_tests_modifier_tab+='`' + mat0[j][1] + '` ,\r\n';
                                    }else{
                                        /* est-ce bien normal ? */
                                        debugger;
                                    }
                                }
                            }
                            if(nb_tab > 5){
                                les_tests_standarts_modifier_update_client1+='"p" : [/* tbel */';
                            }else{
                                les_tests_standarts_modifier_update_client1+='"p" : [';
                            }
                            les_tests_standarts_modifier_update_client1+=les_tests_modifier_tab + '] },\r\n';
                        }
                    }
                }
            }
            if(les_tests_standarts_modifier_update_client1 !== ''){
                src_client2+='        let __les_tests=[\r\n';
                src_client2+='            /*  */\r\n';
                src_client2+=les_tests_standarts_modifier_update_client1;
                src_client2+='        ];\r\n';
                src_client2+='        let __obj_tests=this.__ig1.__fnt1.tester_les_zonnes_saisies(__les_tests , fo1);\r\n';
                src_client2+='        if(__obj_tests.__xst !== __xsu){\r\n';
                src_client2+='            return __obj_tests;\r\n';
                src_client2+='        }\r\n';
            }
            for( let i=0 ; i < liste_des_champs_update.length ; i++ ){
                let nom_du_champ=liste_des_champs_update[i].nom_du_champ;
                /* liste_des_champs_insert */
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_update[i].nom_variable_session !== ''){
                    continue;
                }
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                }else{
                    if(false
                           && (obj_champ.genre_numerique_du_champ === 95
                               || obj_champ.genre_numerique_du_champ === 96
                               || obj_champ.genre_numerique_du_champ === 98)
                    ){
                        les_tests_particuliers_modifier_update_client1+='        if(fo1.' + nom_du_champ + ' !== null && fo1.' + nom_du_champ + ' !== \'\'){\r\n';
                        if(obj_champ.genre_numerique_du_champ === 95 || obj_champ.genre_numerique_du_champ === 96){
                            les_tests_particuliers_modifier_update_client1+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' , true );\r\n';
                        }else{
                            les_tests_particuliers_modifier_update_client1+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' );\r\n';
                        }
                        les_tests_particuliers_modifier_update_client1+='            if(obj1.__xst!==__xsu){\r\n';
                        les_tests_particuliers_modifier_update_client1+='                this.__ig1.ajoute_message({ __xst : __xer, __xme : \'le contenu de "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '" n\\\'est pas dans un format rev valide\'  });\r\n';
                        les_tests_particuliers_modifier_update_client1+='                this.__ig1.affiche_les_messages();\r\n';
                        les_tests_particuliers_modifier_update_client1+='                this.__ig1.retablir_les_boutons_masques();\r\n';
                        les_tests_particuliers_modifier_update_client1+='                try{\r\n';
                        les_tests_particuliers_modifier_update_client1+='                    document.getElementById(\'' + nom_du_champ + '\').focus();\r\n';
                        les_tests_particuliers_modifier_update_client1+='                }catch{}\r\n';
                        les_tests_particuliers_modifier_update_client1+='                return({__xst:__xsu})\r\n';
                        les_tests_particuliers_modifier_update_client1+='            }\r\n';
                        les_tests_particuliers_modifier_update_client1+='        }\r\n';
                        /*  */
                        les_tests_particuliers_modifier_update_serveur1+='        if(fo1.' + nom_du_champ + ' !== null && fo1.' + nom_du_champ + ' !== \'\'){\r\n';
                        if(obj_champ.genre_numerique_du_champ === 95 || obj_champ.genre_numerique_du_champ === 96){
                            les_tests_particuliers_modifier_update_serveur1+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' , true );\r\n';
                        }else{
                            les_tests_particuliers_modifier_update_serveur1+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' );\r\n';
                        }
                        les_tests_particuliers_modifier_update_serveur1+='            if(obj1.__xst!==__xsu){\r\n';
                        les_tests_particuliers_modifier_update_serveur1+='                return({"__xst" : __xer , "__xme" : \'le contenu de "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '" n\\\'est pas dans un format rev valide\'  });\r\n';
                        les_tests_particuliers_modifier_update_serveur1+='            }\r\n';
                        les_tests_particuliers_modifier_update_serveur1+='        }\r\n';
                    }
                    if(obj_champ.genre_objet_du_champ.cht_fonctions_genre !== null){
                        var obj1=this.__ig1.__rev1.rev_tm( obj_champ.genre_objet_du_champ.cht_fonctions_genre );
                        if(obj1.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                        }
                        let mat1=obj1.__xva;
                        let l01=mat1.length;
                        for( let j=1 ; j < l01 ; j=mat1[j][12] ){
                            if(mat1[j][2] === 'f'){
                                les_tests_particuliers_modifier_update_client1+='        let __test_' + i + '_' + j + '=this.__ig1.__fnts_c_et_s.' + mat1[j][1] + '(';
                                les_tests_particuliers_modifier_update_serveur1+='        let __test_' + i + '_' + j + '=this.__ig1.__fnts_c_et_s.' + mat1[j][1] + '(';
                                if(mat1[j][8] === 0){
                                }else{
                                    for( let k=j + 1 ; k < l01 ; k=mat1[k][12] ){
                                        if(mat1[k][2] === 'c'){
                                            if(mat1[k][4] === 0){
                                                les_tests_particuliers_modifier_update_client1+=mat1[k][1] + ',';
                                                les_tests_particuliers_modifier_update_serveur1+=mat1[k][1] + ',';
                                            }else if(mat1[k][4] === 1){
                                                /* entre quotes */
                                                les_tests_particuliers_modifier_update_client1+='\'' + mat1[k][1] + '\',';
                                                les_tests_particuliers_modifier_update_serveur1+='\'' + mat1[k][1] + '\',';
                                            }else{
                                                /* afr */
                                                debugger;
                                                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                                            }
                                        }else{
                                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                                        }
                                    }
                                }
                                les_tests_particuliers_modifier_update_client1+='fo1.' + nom_du_champ + ' , \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\');\r\n';
                                les_tests_particuliers_modifier_update_client1+='        if(__test_' + i + '_' + j + '.__xst!==__xsu){\r\n';
                                les_tests_particuliers_modifier_update_client1+='            return(__test_' + i + '_' + j + ')\r\n';
                                /*
                                  les_tests_particuliers_modifier_update_client1+='            this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : __test_' + i + '_' + j + '.__xme} );\r\n';
                                  les_tests_particuliers_modifier_update_client1+='            this.__ig1.affiche_les_messages();\r\n';
                                  les_tests_particuliers_modifier_update_client1+='            this.__ig1.retablir_les_boutons_masques();\r\n';
                                  les_tests_particuliers_modifier_update_client1+='            try{\r\n';
                                  les_tests_particuliers_modifier_update_client1+='              document.getElementById(\'' + nom_du_champ + '\').focus();\r\n';
                                  les_tests_particuliers_modifier_update_client1+='            }catch{}\r\n';
                                  les_tests_particuliers_modifier_update_client1+='            return({__xst:__xsu})\r\n';
                                */
                                les_tests_particuliers_modifier_update_client1+='        }\r\n';
                                /*  */
                                les_tests_particuliers_modifier_update_serveur1+='fo1.' + nom_du_champ + ' , \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\');\r\n';
                                les_tests_particuliers_modifier_update_serveur1+='        if(__test_' + i + '_' + j + '.__xst!==__xsu){\r\n';
                                les_tests_particuliers_modifier_update_serveur1+='            return( {"__xst" : __xer ,"__xme" : __test_' + i + '_' + j + '.__xme} );\r\n';
                                les_tests_particuliers_modifier_update_serveur1+='        }\r\n';
                            }else{
                                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                            }
                        }
                    }
                }
            }
            src_client2+=les_tests_particuliers_modifier_update_client1;
            src_client2+='        let __fo1={};\r\n';
            src_client2+='        __fo1[co1]=fo1;\r\n';
            src_client2+='        this.__ig1.envoyer_un_colis_au_worker( {/**/\r\n';
            src_client2+='            "__xac" : \'pm1(m1(n1(\'+this.moi+\'),f1(modifier1(\'+retour_a_la_liste+\'))))\',\r\n';
            src_client2+='            "__xva" : { "__fo1" : __fo1 , "__co1" : co1 }\r\n';
            src_client2+='        } );\r\n';
            src_client2+='        return({__xst:__xsu})\r\n';
            src_client2+='    }\r\n';
        }
        if(ref_select !== ''){
            if(est_une_grandeur === 1 && pour_sous_liste_uniquement === 1){
            }else{
                src_serveur_js2+='    /*\r\n';
                src_serveur_js2+='      =============================================================================================================\r\n';
                src_serveur_js2+='    */\r\n';
                src_serveur_js2+='    async recup_' + champ_primaire + '( criteres_select_' + ref_select + ' , __db1 ){\r\n';
                src_serveur_js2+='        let tt' + ref_select + '=await this.__ig1.sql_iij( ' + ref_select + ' , criteres_select_' + ref_select + ' , __db1 );\r\n';
                src_serveur_js2+='        return tt' + ref_select + ';\r\n';
                src_serveur_js2+='    }\r\n';
                src_serveur_js2+='\r\n';
            }
        }
        let l_update_gere_un_nur='';
        if(ref_update !== '' && ref_select !== ''){
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async modifier1( mat , d ){\r\n';
            src_serveur_js2+='        let nom_formulaire=this.__ig1.donnees_recues.__xva.__co1;\r\n';
            src_serveur_js2+='        let fo1=this.__ig1.donnees_recues.__xva.__fo1[nom_formulaire];\r\n';
            src_serveur_js2+='         /**/\r\n';
            if(les_conversions_update1 !== ''){
                src_serveur_js2+='        let __les_convertions=[\r\n';
                src_serveur_js2+='            /*  */';
                src_serveur_js2+=les_conversions_update1;
                src_serveur_js2+='        ];\r\n';
                src_serveur_js2+='        let __obj_convertions=this.__ig1.__fnt1.convertir_les_zonnes_saisies( __les_convertions , fo1 );\r\n';
                src_serveur_js2+='        if(__obj_convertions.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return(__obj_convertions);\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        /* conversion des données numériques verifier_modifier fin */\r\n';
            }
            if(les_tests_standarts_modifier_update_client1 !== ''){
                src_serveur_js2+='        let __les_tests=[\r\n';
                src_serveur_js2+='            /*  */\r\n';
                src_serveur_js2+=les_tests_standarts_modifier_update_client1;
                src_serveur_js2+='        ];\r\n';
                src_serveur_js2+='        let __obj_tests=this.__ig1.__fnt1.tester_les_zonnes_saisies( __les_tests , fo1 );\r\n';
                src_serveur_js2+='        if(__obj_tests.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return __obj_tests;\r\n';
                src_serveur_js2+='        }\r\n';
            }
            src_serveur_js2+=les_tests_particuliers_modifier_update_serveur1;
            src_serveur_js2+='        let retour_a_la_liste=false;\r\n';
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'retour_a_la_liste\' && mat[i][2] === \'f\'){\r\n';
            src_serveur_js2+='                retour_a_la_liste=true;\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            /*#
              if(this.chi_id_projet <= 2){
                  src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
              }else{
                  if(chi_id_basedd_de_reference === 1){
                      src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                  }else{
                      src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                  }
              }
            */
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            var deja_pris=[champ_primaire];
            src_serveur_js2+='        let criteres_select_' + ref_select + '={"T0_' + champ_primaire + '" : fo1.' + champ_primaire + '};\r\n';
            src_serveur_js2+='        let tt' + ref_select + '=await this.recup_' + champ_primaire + '( criteres_select_' + ref_select + ' , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_select + '.__xst !== __xsu || tt' + ref_select + '.__xva.length !== 1){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : aucune modification effectuée [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        await __db1.exec(\'BEGIN TRANSACTION;\');\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_avant_modifier'] === 1){
                src_serveur_js2+='        let __aetavm=await this.actions_et_tests_avant_modifier( mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1 );\r\n';
                src_serveur_js2+='        if(__aetavm.__xst !== __xsu){\r\n';
                src_serveur_js2+='            await __db1.exec(\'ROLLBACK;\');\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : __aetavm.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let __aetavm=await this.actions_et_tests_avant_modifier( mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        let criteres_' + ref_update + '={\r\n';
            src_serveur_js2+='                /**/\r\n';
            for( let i=0 ; i < liste_des_champs_condition_update.length ; i++ ){
                if(liste_des_champs_condition_update[i].nom_variable_session !== ''){
                    /*
                      rien ici
                    */
                }else if(champ_primaire === liste_des_champs_condition_update[i].nom_du_champ){
                    src_serveur_js2+='                    \'c_' + liste_des_champs_condition_update[i].nom_du_champ + '\' : fo1.' + liste_des_champs_condition_update[i].nom_du_champ + ',\n';
                }else if(liste_des_champs_condition_update[i].champ_dans_la_base.genre_objet_du_champ.che_est_nur_genre === 1){
                    src_serveur_js2+='                    \'c_' + liste_des_champs_condition_update[i].nom_du_champ + '\' : fo1.' + liste_des_champs_condition_update[i].nom_du_champ + ',\n';
                }else{
                    if(liste_des_champs_condition_update[i].nom_variable_session !== ''){
                        src_serveur_js2+='                    \'c_' + liste_des_champs_condition_update[i].nom_du_champ + '\' : ';
                        src_serveur_js2+=' this.__ig1.donnees_retournees.' + liste_des_champs_condition_update[i].nom_variable_session + ' ,\n';
                    }else{
                        src_serveur_js2+='                    \'c_' + liste_des_champs_condition_update[i].nom_du_champ + '\' : tt' + ref_select + '.__xva[0][\'T0_' + liste_des_champs_condition_update[i].nom_du_champ + '\'] ,\n';
                    }
                }
            }
            for( let i=0 ; i < liste_des_champs_update.length ; i++ ){
                if(liste_des_champs_update[i].on_affecte_une_formule === 1){
                    continue;
                }
                let nom_du_champ=liste_des_champs_update[i].nom_du_champ;
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(obj_champ.genre_objet_du_champ.che_est_nur_genre === 1){
                    l_update_gere_un_nur=nom_du_champ;
                }
                if(liste_des_champs_update[i].nom_variable_session !== ''){
                    continue;
                }
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                    /*
                      this.#les_bases
                    */
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                }else{
                    if(liste_des_champs_update[i].on_affecte_une_constante !== ''){
                        src_serveur_js2+='                \'n_' + nom_du_champ + '\' : ' + liste_des_champs_update[i].on_affecte_une_constante + ' ,\n';
                    }else{
                        if(obj_champ.non_nulle === false){
                            src_serveur_js2+='                \'n_' + nom_du_champ + '\' : fo1.' + nom_du_champ + ' === \'\'? ( null ) : ( fo1.' + nom_du_champ + ' ) ,\n';
                        }else{
                            src_serveur_js2+='                \'n_' + nom_du_champ + '\' : fo1.' + nom_du_champ + ' ,\n';
                        }
                    }
                }
            }
            src_serveur_js2+='        };\r\n';
            src_serveur_js2+='        /* =========================== mise à jour effective ======================== */\r\n';
            src_serveur_js2+='        let tt' + ref_update + '=await this.__ig1.sql_iij( ' + ref_update + ' , criteres_' + ref_update + ' , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_update + '.__xst !== __xsu  || tt' + ref_update + '.changements !== 1){\r\n';
            src_serveur_js2+='            await __db1.exec(\'ROLLBACK;\');\r\n';
            if(l_update_gere_un_nur !== ''){
                src_serveur_js2+='            if(tt' + ref_select + '.__xva[0].T0_' + l_update_gere_un_nur + ' !== parseInt( fo1.' + l_update_gere_un_nur + ' , 10 )){\r\n';
                src_serveur_js2+='                return({"__xst" : __xer ,"__xme" : \'__nur_ko1_\'});\r\n';
                src_serveur_js2+='            }\r\n';
            }
            src_serveur_js2+='            return({"__xst" : __xer , "__xme" : tt' + ref_update + '.__xme  });\r\n';
            src_serveur_js2+='        }\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['tests_et_actions_apres_modifier'] === 0){
                src_serveur_js2+='        /' + '* let __taam=await this.tests_et_actions_apres_modifier(mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1); *' + '/\r\n';
            }else{
                src_serveur_js2+='        let __taam=await this.tests_et_actions_apres_modifier(mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1);\r\n';
                src_serveur_js2+='        if(__taam.__xst !== __xsu ){\r\n';
                src_serveur_js2+='            await __db1.exec(\'ROLLBACK;\');\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : __taam.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }
            src_serveur_js2+='        await __db1.exec( \'COMMIT;\' );\r\n';
            if(l_update_gere_un_nur !== ''){
                src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'__nouveau_nur\']=parseInt( fo1.' + l_update_gere_un_nur + ' , 10 )+1;\r\n';
            }
            src_serveur_js2+='        if(retour_a_la_liste === true){\r\n';
            src_serveur_js2+='            if(fo1.__mat_liste_si_ok){\r\n';
            src_serveur_js2+='                let mat1=JSON.parse( fo1.__mat_liste_si_ok );\r\n';
            src_serveur_js2+='                await this.liste1( mat1 , 1 , __db1 );\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='            return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        let tt' + ref_select + '_bis=await this.recup_' + champ_primaire + '( criteres_select_' + ref_select + ' , __db1 );\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'page_modification1\']=tt' + ref_select + '_bis;\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
        }
        if(ref_select !== '' && ref_update !== ''){
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async page_modification1( mat , d , ' + champ_primaire + '=null , __db1=null ){\r\n';
            src_serveur_js2+='        if(' + champ_primaire + ' === null){\r\n';
            src_serveur_js2+='            const l01=mat.length;\r\n';
            src_serveur_js2+='            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='                if(mat[i][1] === \'' + champ_primaire + '\'\r\n';
            src_serveur_js2+='                       && mat[i][2] === \'f\'\r\n';
            src_serveur_js2+='                       && mat[i][8] === 1\r\n';
            src_serveur_js2+='                       && mat[i + 1][2] === \'c\'\r\n';
            src_serveur_js2+='                ){\r\n';
            src_serveur_js2+='                    ' + champ_primaire + '=parseInt( mat[i + 1][1] , 10 );\r\n';
            src_serveur_js2+='                }\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }else{\r\n';
            src_serveur_js2+='            this.__ig1.donnees_retournees[__xac]=\'pm1(m1(n1(\' + this.moi + \'),f1(page_modification1(' + champ_primaire + '(\' + ' + champ_primaire + ' + \')))))\';\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        if(' + champ_primaire + ' === null){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'[\' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        if(__db1 === null){\r\n';
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        let tt' + ref_select + '=await this.recup_' + champ_primaire + '( {"T0_' + champ_primaire + '" : ' + champ_primaire + '} , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_select + '.__xst !== __xsu || tt' + ref_select + '.__xva.length !== 1){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : modification impossible [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_apres_page_modifications'] === 1){
                src_serveur_js2+='        let aetam=await this.actions_et_tests_apres_page_modifications(mat , d , tt' + ref_select + '.__xva[0] , __db1);\r\n';
                src_serveur_js2+='        if(aetam.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : aetam.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /* let aetam=await this.actions_et_tests_apres_page_modifications(mat , d , tt' + ref_select + '.__xva[0] , __db1); */\r\n';
            }
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'page_modification1\']=tt' + ref_select + ';\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
            src_serveur_js2+='\r\n';
        }
        if(ref_select !== '' && ref_update !== ''){
            /* tableau_des_extraits_client[extrait_trouve] */
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    page_modification1( mat , d , le_colis1=null ){\r\n';
            src_client2+='        if(!le_colis1.__xva.hasOwnProperty( \'page_modification1\' )){\r\n';
            src_client2+='            return( this.__ig1.affiche_les_messages({"__xst" : __xer ,"__xme" : \'cet élément n\\\'a pas été trouvé\'}) );\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let tup=le_colis1.__xva.page_modification1.__xva[0];\r\n';
            src_client2+='        this.__ig1.afficher_le_titre_des_zones( \'vv_ecran_modification\' , \'entree_module\' , this.DUN_DUNE_ELEMENT_GERE , tup.T0_' + champ_primaire + ' , this.moi , \'' + champ_primaire + '\' );\r\n';
            src_client2+='        let o1=\'\';\r\n';
            let tab_champs_sortie=[];
            for( let i=0 ; i < liste_des_champs_visualisation_update.length ; i++ ){
                if(liste_des_champs_visualisation_update[i].prefixe_du_champ === 'T0'){
                    src_client2+='        /*\r\n';
                    src_client2+='          =====================================================================================================\r\n';
                    src_client2+='        */\r\n';
                    if(liste_des_champs_visualisation_update[i].espece_du_champ === 'DECIMAL'){
                        if(liste_des_champs_visualisation_update[i].longueur_du_champ.indexOf( ',' ) < 0){
                            return({"__xst" : __xer ,"__xme" : "le champ " + liste_des_champs_visualisation_update[i].nom_du_champ + " est un décimal mal défini"});
                        }
                        let decimal_peut_etre_negatif=0;
                        if(liste_des_champs_visualisation_update[i].champ_dans_la_base.meta.hasOwnProperty( 'decimal_peut_etre_negatif' )
                               && (liste_des_champs_visualisation_update[i].champ_dans_la_base.meta.decimal_peut_etre_negatif === '1'
                                   || liste_des_champs_visualisation_update[i].champ_dans_la_base.meta.decimal_peut_etre_negatif === 1)
                        ){
                            decimal_peut_etre_negatif=1;
                        }
                        let objl=this.calcul_des_longueurs_des_champs_decimaux( liste_des_champs_visualisation_update[i].longueur_du_champ , decimal_peut_etre_negatif );
                        if(objl.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : objl.__xme});
                        }
                        /* longueur_affichage , longueur_affichage_partie_entiere , longueur_affichage_partie_decimale */
                        let a_transmettre={
                            "nom_du_champ" : liste_des_champs_visualisation_update[i].nom_du_champ ,
                            "__contexte" : 'voir1' ,
                            "libelle_du_champ" : liste_des_champs_visualisation_update[i].champ_dans_la_base.meta.libelle_du_champ.replace( /"/g , '&quote;' ).replace( /'/g , '&apos;' ) ,
                            "ldc" : '' + liste_des_champs_visualisation_update[i].longueur_du_champ ,
                            "longueur_affichage" : objl.longueur_affichage ,
                            "nombre_de_decimales" : objl.dont_nombre_de_decimales
                        };
                        src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_decimale2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else{
                        let obj_champ=this.#obj_table.champs[liste_des_champs_visualisation_update[i].nom_du_champ];
                        if(obj_champ.hasOwnProperty( 'table_mere' )
                               && obj_champ.hasOwnProperty( 'champ_pere' )
                               && obj_champ.table_mere !== ''
                               && obj_champ.champ_pere !== ''
                        ){
                            /*# 
                              if('fld_refdornier_modele' === obj_champ.nom_du_champ){
                                  debugger
                              }
                            */
                            let nom_table_mere=this.#obj_bdd[this.#nom_de_la_table].champs[obj_champ.nom_du_champ].table_mere;
                            let nom_du_lien='';
                            if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                                nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                                if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                                    nom_du_lien='grandeurs' + puiser_avec;
                                }
                            }else{
                                var nom_de_la_classe_lien='';
                                if(nom_table_mere.substr( 0 , 4 ) === 'tbl_'){
                                    nom_de_la_classe_lien=nom_table_mere.substr( 4 );
                                }else{
                                    nom_de_la_classe_lien=nom_table_mere;
                                }
                                let exception_grandeur='1';
                                if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                                    exception_grandeur='2';
                                    if(puiser_avec !== 2){
                                        exception_grandeur=parseInt( puiser_avec , 10 );
                                    }
                                }
                                nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                            }
                            if(obj_champ.table_mere === 'tbl_grandeurs'){
                                let a_transmettre={
                                    "nom_du_champ" : obj_champ.nom_du_champ ,
                                    "__contexte" : 'voir1' ,
                                    "longueur_du_champ" : obj_champ.longueur_du_champ ,
                                    "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                    "description_du_champ" : obj_champ.meta.description_du_champ ,
                                    "chi_id_basedd" : this.__ig1.est_num( obj_champ.base_mere ) ? ( parseInt( obj_champ.base_mere , 10 ) ) : ( chi_id_basedd_de_reference ) ,
                                    "chi_id_parametre" : obj_champ.meta.chi_id_parametre ,
                                    "bouton_vider" : !obj_champ.non_nulle ,
                                    "nom_du_lien" : nom_du_lien
                                };
                                let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                                if(les_suggestions.length > 0){
                                    a_transmettre['les_suggestions']=les_suggestions;
                                }
                                src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_grandeurx2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                            }else{
                                let liste_des_champs_libelles=this.obtenir_les_libelles_de_parent_de( obj_champ , les_jointures , liste_des_champs_select );
                                let a_transmettre={
                                    "nom_du_champ" : obj_champ.nom_du_champ ,
                                    "__contexte" : 'voir1' ,
                                    "longueur_du_champ" : obj_champ.longueur_du_champ ,
                                    "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                    "description_du_champ" : obj_champ.meta.description_du_champ ,
                                    "bouton_vider" : !obj_champ.non_nulle ,
                                    "nom_du_lien" : nom_du_lien ,
                                    "liste_des_champs_libelles" : liste_des_champs_libelles
                                };
                                let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                                if(les_suggestions.length > 0){
                                    a_transmettre['les_suggestions']=les_suggestions;
                                }
                                src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_autrex2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                            }
                        }else{
                            src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_text2( tup , {\r\n';
                            src_client2+='            "nom_du_champ" : "' + liste_des_champs_visualisation_update[i].nom_du_champ + '" ,\r\n';
                            src_client2+='            "__contexte" : "voir1" ,\r\n';
                            src_client2+='            "libelle_du_champ" : "' + liste_des_champs_visualisation_update[i].libelle_du_champ.replace( /"/g , '&quote;' ).replace( /'/g , '&apos;' ) + '"\r\n';
                            src_client2+='        } );\r\n';
                        }
                    }
                    continue;
                }else{
                    src_client2+='        /*\r\n';
                    src_client2+='          =====================================================================================================\r\n';
                    src_client2+='        */\r\n';
                    src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_text2( tup , {\r\n';
                    src_client2+='            "nom_du_champ" : "' + liste_des_champs_visualisation_update[i].nom_du_champ + '" ,\r\n';
                    src_client2+='            "__contexte" : "voir1" ,\r\n';
                    src_client2+='            "libelle_du_champ" : "' + liste_des_champs_visualisation_update[i].libelle_du_champ.replace( /"/g , '&quote;' ).replace( /'/g , '&apos;' ) + '" ,\r\n';
                    src_client2+='            "prefixe_du_champ" : "' + liste_des_champs_visualisation_update[i].prefixe_du_champ + '"\r\n';
                    src_client2+='        } );\r\n';
                    continue;
                }
                src_client2+='        /*\r\n';
                src_client2+='          =====================================================================================================\r\n';
                src_client2+='        */\r\n';
                src_client2+='        o1+=\'  <div class="yy_edition_champ1">\';\r\n';
                src_client2+='        o1+=\'    <div class="yy_edition_libelle1">\';\r\n';
                src_client2+='        o1+=\'      <span>' + liste_des_champs_visualisation_update[i].champ_dans_la_base.libelle_du_champ + '</span>\';\r\n';
                src_client2+='        o1+=\'    </div>\';\r\n';
                src_client2+='        o1+=\'    <div class="yy_edition_valeur1">\';\r\n';
                src_client2+='        if(tup.' + liste_des_champs_visualisation_update[i].prefixe_du_champ + '_' + liste_des_champs_visualisation_update[i].nom_du_champ + ' === undefined){\r\n';
                src_client2+='            o1+=\'        <div class="yy__0">ATTENTION, ERREUR DE SQL :  LE CHAMP n\\\'est pas inclus dans le SELECT</div>\';\r\n';
                src_client2+='        }\r\n';
                src_client2+='        o1+=\'        <span>\';\r\n';
                src_client2+='        o1+=tup.' + liste_des_champs_visualisation_update[i].prefixe_du_champ + '_' + liste_des_champs_visualisation_update[i].nom_du_champ + ';\r\n';
                for( let j=0 ; j < this.#dependances[chi_id_basedd_de_reference].length ; j++ ){
                    if(this.#dependances[chi_id_basedd_de_reference][j].table_fille === table_de_reference
                           && this.#dependances[chi_id_basedd_de_reference][j].champ_fils === liste_des_champs_visualisation_update[i].nom_du_champ
                    ){
                        let dependance=this.#dependances[chi_id_basedd_de_reference][j];
                        let base_mere=dependance.base_mere;
                        let table_mere=dependance.table_mere;
                        let champ_pere=dependance.champ_pere;
                        /*
                          on va chercher dans la requête select une référence à ce champ
                        */
                        for( let k=0 ; k < les_jointures.length ; k++ ){
                            if(les_jointures[k].aa_provenance === 'jointure_gauche'
                                   && les_jointures[k].nom_de_la_table === table_mere
                                   && les_jointures[k].alias2 === 'T0'
                                   && les_jointures[k].champ2 === liste_des_champs_visualisation_update[i].nom_du_champ
                            ){
                                let la_jointure=les_jointures[k];
                                if( typeof ( typeof la_jointure.libelles_lien) === 'string'){
                                    if(la_jointure.nom_de_la_table === 'tbl_grandeurs'){
                                        src_client2+='        o1 +=  this.__ig1.fi2(tup.' + la_jointure.alias1 + '_chp_cle_grandeur) ;\r\n';
                                        un_champ_libelle_trouve=true;
                                    }else{
                                        for( let l=0 ; l < la_jointure.libelles_lien.length ; l++ ){
                                            src_client2+='        o1+=\' \' + this.__ig1.fi2(tup.' + la_jointure.alias1 + '_' + la_jointure.libelles_lien[l] + ') ;\r\n';
                                        }
                                    }
                                }else{
                                    if(Array.isArray( la_jointure.libelles_lien ) === true){
                                        for( let j=0 ; l < la_jointure.libelles_lien.length ; l++ ){
                                            debugger;
                                            src_client2+='        o1+=\' \' + this.__ig1.fi2(tup.' + la_jointure.alias1 + '_' + la_jointure.libelles_lien[l] + ') ;\r\n';
                                        }
                                    }else{
                                        debugger;
                                    }
                                }
                            }
                        }
                    }
                }
                src_client2+='        o1+=\'        </span>\';\r\n';
                src_client2+='        o1+=\'    </div>\';\r\n';
                src_client2+='        o1+=\'  </div>\';\r\n';
            }
            for( let i=0 ; i < liste_des_champs_update.length ; i++ ){
                let nom_du_champ=liste_des_champs_update[i].nom_du_champ;
                if(liste_des_champs_update[i].nom_variable_session !== ''){
                    continue;
                }
                if(liste_des_champs_update[i].on_affecte_une_formule){
                    continue;
                }
                if(tab_champs_sortie.includes( nom_du_champ )){
                    continue;
                }
                let c_est_un_premier_champ_de_combinaison=null;
                for(let j in champs_combinaison_update){
                    /* champs_combinaison_update */
                    if(champs_combinaison_update[j].combinaison[0].hasOwnProperty( 'nom_complet_du_champ' )){
                        if(champs_combinaison_update[j].combinaison[0].nom_du_champ === nom_du_champ){
                            c_est_un_premier_champ_de_combinaison=j;
                            break;
                        }
                    }else{
                        return({
                                "__xst" : __xer ,
                                "__xme" : "attention, les champs de champs_combinaison_update de la requete " + ref_liste_ecran + " sont mal définis "
                            });
                    }
                }
                let c_est_un_nieme_champ_de_combinaison=null;
                for(let j in champs_combinaison_update){
                    for( let k=1 ; k < champs_combinaison_update[j].combinaison.length ; k++ ){
                        if(nom_du_champ === champs_combinaison_update[j].combinaison[k].nom_du_champ){
                            c_est_un_nieme_champ_de_combinaison=k;
                        }
                    }
                }
                if(c_est_un_nieme_champ_de_combinaison !== null){
                    continue;
                }
                if(c_est_un_premier_champ_de_combinaison !== null){
                    src_client2+='        /*\r\n';
                    src_client2+='          =========== combinaison =============================================================================\r\n';
                    src_client2+='        */\r\n';
                    src_client2+='        o1+=\'<div class="yy_edition_champ2">\';\r\n';
                    for( let j=0 ; j < champs_combinaison_update[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                        let combi=champs_combinaison_update[c_est_un_premier_champ_de_combinaison].combinaison[j];
                        for( let k=0 ; k < liste_des_champs_update.length ; k++ ){
                            let elem=liste_des_champs_update[k];
                            if(elem.nom_du_champ === combi.nom_du_champ){
                                tab_champs_sortie.push( elem.nom_du_champ );
                                let obj_champ=this.#obj_table.champs[elem.nom_du_champ];
                                if(elem.table_mere === 'tbl_grandeurs'){
                                    let nom_du_lien='';
                                    if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                                        nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                                        if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                                            nom_du_lien='grandeurs' + puiser_avec;
                                        }
                                    }else{
                                        var nom_de_la_classe_lien='';
                                        if(elem.table_mere.substr( 0 , 4 ) === 'tbl_'){
                                            nom_de_la_classe_lien=elem.table_mere.substr( 4 );
                                        }else{
                                            nom_de_la_classe_lien=elem.table_mere;
                                        }
                                        let exception_grandeur='1';
                                        if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                                            exception_grandeur='2';
                                            if(puiser_avec !== 2){
                                                exception_grandeur=parseInt( puiser_avec , 10 );
                                            }
                                        }
                                        nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                                    }
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_grandeur1( tup , {\r\n';
                                    src_client2+='          "nom_du_champ" : "' + obj_champ.nom_du_champ + '" ,\r\n';
                                    src_client2+='          "__contexte" : \'modifier1\' ,\r\n';
                                    src_client2+='          "libelle_du_champ" : \'' + obj_champ.meta.nom_bref_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\' ,\r\n';
                                    src_client2+='          "nom_du_lien" : \'' + nom_du_lien + '\' ,\r\n';
                                    src_client2+='          "chi_id_basedd" : ' + chi_id_basedd_de_reference + ' ,\r\n';
                                    src_client2+='          "chi_id_parametre" : ' + obj_champ.meta.chi_id_parametre + ' ,\r\n';
                                    src_client2+='          "pouvoir_annuler" : ' + (obj_champ.non_nulle === true ? ( 'false' ) : ( 'true' )) + ' ,\r\n';
                                    src_client2+='        } , this);\r\n';
                                    src_client2+='\r\n';
                                    break;
                                }else if(obj_champ.genre_numerique_du_champ === 22){
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_date1_pour_ecran(';
                                    src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                    src_client2+=' tup ,';
                                    src_client2+=' \'modifier1\' ,';
                                    src_client2+=' \'' + obj_champ.meta.nom_bref_du_champ + '\'';
                                    src_client2+=' );\r\n';
                                    break;
                                }else if(obj_champ.genre_numerique_du_champ === 25){
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_nulle_zero_un_pour_ecran(';
                                    src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                    src_client2+=' tup ,';
                                    src_client2+=' \'modifier1\' ,';
                                    src_client2+=' \'' + obj_champ.meta.nom_bref_du_champ + '\'';
                                    src_client2+=' );\r\n';
                                    break;
                                }else if(obj_champ.genre_numerique_du_champ === 5){
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_zero_un_pour_ecran1(';
                                    src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                    src_client2+=' tup ,';
                                    src_client2+=' \'modifier1\' ,';
                                    src_client2+=' \'' + obj_champ.meta.nom_bref_du_champ + '\'';
                                    src_client2+=' );\r\n';
                                    break;
                                }else if(obj_champ.espece_du_champ.toUpperCase() === 'DECIMAL'){
                                    let lng_size=21;
                                    let lng_maxlength=21;
                                    if(obj_champ.longueur_du_champ.indexOf( ',' ) >= 0){
                                        let tabt=obj_champ.longueur_du_champ.split( ',' );
                                        /* +1 pour la virgule 4,2 indique 4 positions numériques dont 2 virgules */
                                        lng_maxlength=parseInt( tabt[0] , 10 ) + 1;
                                        if(lng_maxlength < lng_size){
                                            lng_size=lng_maxlength;
                                        }
                                    }
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_decimale1(';
                                    src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                    src_client2+=' tup ,';
                                    src_client2+=' \'modifier1\' ,';
                                    src_client2+=' \'' + obj_champ.meta.libelle_du_champ + '\' ,';
                                    src_client2+=' ' + lng_size + ' ,';
                                    src_client2+=' ' + lng_maxlength + '';
                                    src_client2+=' );\r\n';
                                    break;
                                }else if(obj_champ.espece_du_champ.toUpperCase() === 'INTEGER'){
                                    let lng_size=21;
                                    let lng_maxlength=21;
                                    if(this.__ig1.est_num( obj_champ.longueur_du_champ )){
                                        lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                                        lng_size=lng_maxlength;
                                    }else{
                                        let tabt=obj_champ.longueur_du_champ.split( ',' );
                                        lng_maxlength=parseInt( tabt[0] , 10 );
                                        if(lng_maxlength < lng_size){
                                            lng_size=lng_maxlength;
                                        }
                                    }
                                    let a_transmettre={
                                        "nom_du_champ" : obj_champ.nom_du_champ ,
                                        "__contexte" : "modifier1" ,
                                        "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                        "lng_size" : lng_size ,
                                        "lng_maxlength" : lng_maxlength
                                    };
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_entier1( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                                    break;
                                }else if(obj_champ.espece_du_champ.toUpperCase() === 'VARCHAR'){
                                    let lng_size=8;
                                    let lng_maxlength=255;
                                    if(this.__ig1.est_num( obj_champ.longueur_du_champ )){
                                        lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                                    }else{
                                        let tabt=obj_champ.longueur_du_champ.split( ',' );
                                        lng_maxlength=parseInt( tabt[0] , 10 );
                                        if(lng_maxlength < lng_size){
                                            lng_size=lng_maxlength;
                                        }
                                    }
                                    if(lng_maxlength > 0 && lng_maxlength < lng_size){
                                        lng_size=lng_maxlength;
                                    }
                                    let a_transmettre={
                                        "nom_du_champ" : obj_champ.nom_du_champ ,
                                        "__contexte" : "modifier1" ,
                                        "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                        "lng_size" : lng_size ,
                                        "lng_maxlength" : lng_maxlength ,
                                        "non_nulle" : ( obj_champ.hasOwnProperty('non_nulle') ? obj_champ.non_nulle : false ) ,
                                    };
                                    src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_varchar1( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                                }else{
                                    debugger;
                                    return({
                                            "__xst" : __xer ,
                                            "__xme" : 'seuls les champs ayant comme table mere tbl_grandeurs peuvent être utilisés dans le update (' + ref_update + ') ' + this.__ig1.nl2()
                                        });
                                }
                            }
                        }
                    }
                    src_client2+='        o1+=\'</div>\';\r\n';
                    continue;
                }
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                    /*
                      this.#les_bases
                    */
                }
                let contient_description=false;
                let contenu_champ_description='';
                if(obj_champ.meta.hasOwnProperty( 'description_du_champ' ) && obj_champ.meta.description_du_champ !== ''){
                    contient_description=true;
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1 || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1){
                    continue;
                }else if(obj_champ.genre_objet_du_champ.che_est_nur_genre === 1){
                    src_client2+='        /*\r\n';
                    src_client2+='          =====================================================================================\r\n';
                    src_client2+='        */\r\n';
                    src_client2+='        o1 += \'     <input type="hidden" id="' + obj_champ.nom_du_champ + '" value="\' + this.__ig1.fi2( tup.T0_' + obj_champ.nom_du_champ + ' ) + \'" />\' ;\r\n';
                    continue;
                }else if(obj_champ.hasOwnProperty( 'table_mere' )
                       && obj_champ.hasOwnProperty( 'champ_pere' )
                       && obj_champ.table_mere !== ''
                       && obj_champ.champ_pere !== ''
                ){
                    let nom_table_mere=this.#obj_bdd[this.#nom_de_la_table].champs[obj_champ.nom_du_champ].table_mere;
                    let nom_du_lien='';
                    if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                        nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                        if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                            nom_du_lien='grandeurs' + puiser_avec;
                        }
                    }else{
                        var nom_de_la_classe_lien='';
                        if(nom_table_mere.substr( 0 , 4 ) === 'tbl_'){
                            nom_de_la_classe_lien=nom_table_mere.substr( 4 );
                        }else{
                            nom_de_la_classe_lien=nom_table_mere;
                        }
                        let exception_grandeur='1';
                        if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                            exception_grandeur='2';
                            if(puiser_avec !== 2){
                                exception_grandeur=parseInt( puiser_avec , 10 );
                            }
                        }
                        nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                    }
                    if(obj_champ.table_mere === 'tbl_grandeurs'){
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'modification1' ,
                            "longueur_du_champ" : obj_champ.longueur_du_champ ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "description_du_champ" : obj_champ.meta.description_du_champ ,
                            "chi_id_basedd" : this.__ig1.est_num( obj_champ.base_mere ) ? ( parseInt( obj_champ.base_mere , 10 ) ) : ( chi_id_basedd_de_reference ) ,
                            "chi_id_parametre" : obj_champ.meta.chi_id_parametre ,
                            "bouton_vider" : !obj_champ.non_nulle ,
                            "nom_du_lien" : nom_du_lien
                        };
                        let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                        if(les_suggestions.length > 0){
                            a_transmettre['les_suggestions']=les_suggestions;
                        }
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_grandeurx2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                    }else{
                        let liste_des_champs_libelles=this.obtenir_les_libelles_de_parent_de( obj_champ , les_jointures , liste_des_champs_select );
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'modification1' ,
                            "longueur_du_champ" : obj_champ.longueur_du_champ ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "description_du_champ" : obj_champ.meta.description_du_champ ,
                            "bouton_vider" : !obj_champ.non_nulle ,
                            "nom_du_lien" : nom_du_lien ,
                            "liste_des_champs_libelles" : liste_des_champs_libelles
                        };
                        let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                        if(les_suggestions.length > 0){
                            a_transmettre['les_suggestions']=les_suggestions;
                        }
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_autrex2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                    }
                }else{
                    if(indice_methode_page_modification1 > 0){
                        if(liste_des_fonctions_pages1['page_modification1']
                               && liste_des_fonctions_pages1['page_modification1'].hasOwnProperty( 'ajouter__avant__' + obj_champ.nom_du_champ )
                        ){
                            src_client2+='\r\n        /' + '*\r\n    ==========\r\n      dans source est_extrait page_modification ajouter__avant__' + obj_champ.nom_du_champ + ' update sql_' + ref_update + ' *' + '/\r\n' + liste_des_fonctions_pages1['page_modification1']['ajouter__avant__' + obj_champ.nom_du_champ];
                        }
                    }
                    if(obj_champ.genre_objet_du_champ.chi_id_genre === 22){
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_date2( tup , {\r\n';
                        src_client2+='            "nom_du_champ" : "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" ,\r\n';
                        src_client2+='            "__contexte" : "modification1" ,\r\n';
                        src_client2+='            "libelle_du_champ" : "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        if(obj_champ.meta.description_du_champ){
                            src_client2+='            "description_du_champ" : "' + obj_champ.meta.description_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        }
                        src_client2+='        } );\r\n';
                        /*  */
                    }else if(obj_champ.genre_objet_du_champ.chi_id_genre === 23){
                        /*
                          si c'est une heure hh_mm_ss
                        */
                        /*  */
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_heure2( tup , {\r\n';
                        src_client2+='            "nom_du_champ" : "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" ,\r\n';
                        src_client2+='            "__contexte" : "modification1" ,\r\n';
                        src_client2+='            "libelle_du_champ" : "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        if(obj_champ.meta.description_du_champ){
                            src_client2+='            "description_du_champ" : "' + obj_champ.meta.description_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        }
                        src_client2+='        } );\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'VARCHAR'){
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        let liens_parmis_du_genre1=[];
                        if(obj_champ.genre_objet_du_champ.cht_parmis_genre && obj_champ.genre_objet_du_champ.cht_parmis_genre !== ''){
                            let obj_liens1=this.liste_des_liens_parmis1( obj_champ );
                            if(obj_liens1.__xst !== __xsu){
                                return({"__xst" : __xer ,"__xme" : obj_liens1.__xme});
                            }
                            liens_parmis_du_genre1=obj_liens1.__xva;
                        }
                        let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                        if(les_suggestions.length > 0 && liens_parmis_du_genre1.length > 0){
                            return({
                                    "__xst" : __xer ,
                                    "__xme" : 'le champ "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" contient à la fois des "parmis" et des suggestions '
                                });
                        }
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_text2( tup , {\r\n';
                        src_client2+='            "nom_du_champ" : "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" ,\r\n';
                        src_client2+='            "__contexte" : "modification1" ,\r\n';
                        src_client2+='            "longueur_du_champ" : \'' + obj_champ.longueur_du_champ + '\' ,\r\n';
                        if(les_suggestions.length > 0){
                            src_client2+='            "les_suggestions" : ' + JSON.stringify( this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions ) + ' ,\r\n';
                        }
                        if(liens_parmis_du_genre1.length > 0){
                            src_client2+='            "liens_parmis_du_genre1" : ' + JSON.stringify( liens_parmis_du_genre1 ) + ' ,';
                        }
                        src_client2+='            "libelle_du_champ" : "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        if(obj_champ.meta.description_du_champ){
                            src_client2+='            "description_du_champ" : "' + obj_champ.meta.description_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        }
                        if(obj_champ.hasOwnProperty('non_nulle') && obj_champ.non_nulle === true){
                            src_client2+='            "non_nulle" : true ,';
                        }
                        src_client2+=this.ajouter_specifites_champs_update1( specifites_champs_update[obj_champ.nom_du_champ] , ref_update );
                        src_client2+='        } );\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'TEXT'){
                        let hauteur_par_defaut=10;
                        if(obj_champ.hasOwnProperty( 'longueur_du_champ' )
                               && !this.__ig1.est_entier( obj_champ.longueur_du_champ )
                               && obj_champ.longueur_du_champ.indexOf( '.' ) > 0
                        ){
                            let tab=obj_champ.longueur_du_champ.split( '.' );
                            if(tab.length >= 0 && this.__ig1.est_num( tab[0] )){
                                hauteur_par_defaut=parseInt( tab[0] , 10 );
                            }
                        }else if(obj_champ.hasOwnProperty( 'longueur_du_champ' ) && this.__ig1.est_entier( obj_champ.longueur_du_champ )){
                            hauteur_par_defaut=parseInt( obj_champ.longueur_du_champ , 10 );
                        }
                        let format_du_source=0;
                        if(obj_champ.genre_numerique_du_champ === 95
                               || obj_champ.genre_numerique_du_champ === 96
                               || obj_champ.genre_numerique_du_champ === 98
                        ){
                            format_du_source=2;
                        }else if(obj_champ.genre_numerique_du_champ === 97){
                            format_du_source=1;
                        }
                        let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                        src_client2+='        /' + '*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        *' + '/\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_textarea2( tup , {\r\n';
                        src_client2+='            "nom_du_champ" : "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" ,\r\n';
                        src_client2+='            "__contexte" : "modification1" ,\r\n';
                        src_client2+='            "libelle_du_champ" : "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        src_client2+='            "rows" : ' + hauteur_par_defaut + ' ,\r\n';
                        src_client2+='            "cols" : 50 ,\r\n';
                        if(obj_champ.meta.description_du_champ){
                            src_client2+='            "description_du_champ" : "' + obj_champ.meta.description_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        }
                        if(format_du_source > 0){
                            src_client2+='            "format_du_source" : ' + format_du_source + ' ,';
                        }
                        if(les_suggestions.length > 0){
                            src_client2+='            "les_suggestions" : ' + JSON.stringify( this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions ) + ' ,\r\n';
                        }
                        src_client2+=this.ajouter_specifites_champs_update1( specifites_champs_update[obj_champ.nom_du_champ] , ref_update );
                        src_client2+='        } );\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'INTEGER'
                           || obj_champ.genre_objet_du_champ.chp_espece_genre === 'FLOAT'
                    ){
                        if(obj_champ.genre_numerique_du_champ === 25){
                            let a_transmettre={
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'modifier1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                "description_du_champ" : obj_champ.meta.description_du_champ
                            };
                            src_client2+='        /*\r\n';
                            src_client2+='          =====================================================================================\r\n';
                            src_client2+='        */\r\n';
                            src_client2+='        o1+=this.__ig1.__fnt1.html_edition_nulle_zero_un_pour_ecran2( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }else if(obj_champ.genre_numerique_du_champ === 5){
                            let a_transmettre={
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'modification1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                "description_du_champ" : obj_champ.meta.description_du_champ
                            };
                            src_client2+='        /*\r\n';
                            src_client2+='          =====================================================================================\r\n';
                            src_client2+='        */\r\n';
                            src_client2+='        o1+=this.__ig1.__fnt1.html_edition_zero_un2( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }else{
                            let lng_size=21;
                            let lng_maxlength=21;
                            if(obj_champ.longueur_du_champ !== ''){
                                lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                                if(lng_maxlength < lng_size){
                                    lng_size=lng_maxlength;
                                }
                            }
                            let a_transmettre={
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'modification1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                "description_du_champ" : obj_champ.meta.description_du_champ ,
                                "lng_size" : lng_size ,
                                "lng_maxlength" : lng_maxlength
                            };
                            let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                            if(les_suggestions.length > 0){
                                a_transmettre['les_suggestions']=les_suggestions;
                            }
                            src_client2+='            /*\r\n';
                            src_client2+='              =============================================================================================\r\n';
                            src_client2+='            */\r\n';
                            src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_entier2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'DECIMAL'){
                        let decimal_peut_etre_negatif=0;
                        if(obj_champ.meta.hasOwnProperty( 'decimal_peut_etre_negatif' )
                               && (obj_champ.meta.decimal_peut_etre_negatif === '1'
                                   || obj_champ.meta.decimal_peut_etre_negatif === 1)
                        ){
                            decimal_peut_etre_negatif=1;
                        }
                        let objl=this.calcul_des_longueurs_des_champs_decimaux( obj_champ.longueur_du_champ , decimal_peut_etre_negatif );
                        if(objl.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : objl.__xme});
                        }
                        /* longueur_affichage , longueur_affichage_partie_entiere , longueur_affichage_partie_decimale , dont_nombre_de_decimales */
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'modification1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "description_du_champ" : obj_champ.meta.description_du_champ ,
                            "nombre_de_decimales" : objl.dont_nombre_de_decimales ,
                            "ldc" : '' + obj_champ.longueur_du_champ ,
                            "longueur_affichage" : objl.longueur_affichage
                        };
                        let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                        if(les_suggestions.length > 0){
                            a_transmettre['les_suggestions']=les_suggestions;
                        }
                        src_client2+='            /*\r\n';
                        src_client2+='              =============================================================================================\r\n';
                        src_client2+='            */\r\n';
                        src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_decimale2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else{
                        /*
                          AFR
                        */
                        debugger;
                    }
                }
                if(indice_methode_page_modification1 > 0){
                    if(liste_des_fonctions_pages1['page_modification1']
                           && liste_des_fonctions_pages1['page_modification1'].hasOwnProperty( 'ajouter__après__' + obj_champ.nom_du_champ )
                    ){
                        src_client2+='\r\n        /' + '*\r\n    ==========\r\n      dans source est_extrait dans page_modification ajouter__après__' + obj_champ.nom_du_champ + '  *' + '/\r\n' + liste_des_fonctions_pages1['page_modification1']['ajouter__après__' + obj_champ.nom_du_champ];
                    }
                }
            }
            if(contient_televersement === 1){
                src_client2+='        /*\r\n';
                src_client2+='          =====================================================================================================\r\n';
                src_client2+='        */\r\n';
                src_client2+='        o1+=\'  <div class="yy_edition_champ1">\';\r\n';
                src_client2+='        o1+=\'    <div class="yy_edition_libelle1">\';\r\n';
                src_client2+='        o1+=\'      <div>fichiers attachés</div>\';\r\n';
                src_client2+='        o1+=\'    </div>\';\r\n';
                src_client2+='        o1+=\'    <div class="yy_edition_valeur1">\';\r\n';
                src_client2+='        o1+=\'      <button class="yy_b1 yy__1" rev_clic1="\';\r\n';
                src_client2+='        o1+=\'m1(n1(__televersement2),f1(afficher_la_sous_fenetre_televersement1(\';\r\n';
                src_client2+='        o1+=\'  traitement_final(\';\r\n';
                src_client2+='        o1+=\'    pm1(\';\r\n';
                src_client2+='        o1+=\'      m1(\';\r\n';
                src_client2+='        o1+=\'        n1(__televersement2),\';\r\n';
                src_client2+='        o1+=\'        f1(\';\r\n';
                src_client2+='        o1+=\'          enregistrer_televersement_standard1(\';\r\n';
                src_client2+='        o1+=\'            chi_id_basedd(3),\';\r\n';
                src_client2+='        o1+=\'            nom_de_la_table_referente(\\\'' + table_de_reference + '\\\'),\';\r\n';
                src_client2+='        o1+=\'            id_element(\' + tup.T0_' + champ_primaire + ' + \'),\';\r\n';
                src_client2+='        o1+=\'            nom_champ_cle(' + champ_primaire + ')\';\r\n';
                src_client2+='        o1+=\'            recharger_la_page_courante(1)\';\r\n';
                src_client2+='        o1+=\'          )\';\r\n';
                src_client2+='        o1+=\'        )\';\r\n';
                src_client2+='        o1+=\'      )\';\r\n';
                src_client2+='        o1+=\'    )\';\r\n';
                src_client2+='        o1+=\'  )\';\r\n';
                src_client2+='        o1+=\'  plusieurs_fichiers_possibles(5)\';\r\n';
                src_client2+='        o1+=\')))\';\r\n';
                src_client2+='        o1+=\'" >téléverser un fichier attaché</button>\';\r\n';
                src_client2+='        o1+=\'<div id="fichiers_leleverses1">\';\r\n';
                src_client2+='        if(le_colis1.__xva.hasOwnProperty( \'fichiers_televerses\' ) && le_colis1.__xva.fichiers_televerses.length > 0){\r\n';
                src_client2+='            o1+=this.__ig1.__fnt1.html_des_telechargements( le_colis1.__xva.fichiers_televerses , tup.T0_' + champ_primaire + ' , \'' + table_de_reference + '\' , ' + chi_id_basedd_de_reference + ' , \'' + champ_primaire + '\' );\r\n';
                src_client2+='        }\r\n';
                src_client2+='        o1+=\'</div>\';\r\n';
                src_client2+='        o1+=\'    </div>\';\r\n';
                src_client2+='        o1+=\'  </div>\';\r\n';
            }
            src_client2+='            /*\r\n';
            src_client2+='              =============================================================================================\r\n';
            src_client2+='            */\r\n';
            src_client2+='            o1+=\'      <input type="hidden" id="' + champ_primaire + '" value="\' + tup.T0_' + champ_primaire + ' + \'">\';\r\n';
            src_client2+='            /*\r\n';
            src_client2+='              =============================================================================================\r\n';
            src_client2+='            */\r\n';
            src_client2+='        let cmd=\'\';\r\n';
            src_client2+='        cmd+=\'liste1(\';\r\n';
            src_client2+='        for(let i in  this.tableau_des_filtres[\'liste1\']){\r\n';
            src_client2+='          if(this.filtres[\'liste1\'][i]!==\'\'){\r\n';
            src_client2+='            cmd+=i+\'(\\\'\'+this.__ig1.fi2(this.filtres[\'liste1\'][i])+\'\\\')\';\r\n';
            src_client2+='          }\r\n';
            src_client2+='        }\r\n';
            src_client2+='        cmd+=\')\';\r\n';
            src_client2+='        let obj2=this.__ig1.__rev1.rev_tm(cmd);\r\n';
            src_client2+='        let jso=JSON.stringify(obj2.__xva);\r\n';
            if(masquer_le_bouton_modifier_et_retour === 1){
                src_client2+='        document.getElementById( \'vv_bouton_modifier_et_retour_\' + this.moi + \'\' ).style.display=\'none\';\r\n';
            }
            if(masquer_le_bouton_modifier1 === 1){
                src_client2+='        document.getElementById( \'vv_bouton_modifier_seulement_\' + this.moi + \'\' ).style.display=\'none\';\r\n';
            }
            src_client2+='        o1+=\'      <input type="hidden" id="__mat_liste_si_ok" value="\'+this.__ig1.fi2(jso)+\'" />\';\r\n';
            src_client2+='        o1+=\'<div class="yy__bdp1"></div>\';\r\n';
            src_client2+='        this.__ig1.maj_inner1( \'vv_ecran_modification_zone_contenu\' , o1 );\r\n';
            src_client2+='        this.__ig1.maj_hash(mat,0);\r\n';
            src_client2+='        this.__ig1.maj_title_htm1(\'modification \'+this.DUN_DUNE_ELEMENT_GERE);\r\n';
            src_client2+='        this.afficher_le_contenu_sous_pg_modif1( mat , d , le_colis1 );\r\n';
            src_client2+='        \r\n';
            src_client2+='        this.__ig1.repositionner_les_boutons_action( \'vv_ecran_modification_zone_boutons\' );\r\n';
            src_client2+='        if(this.__ig1.__decallage_page_avant_envoi > 0){\r\n';
            src_client2+='            window.scrollTo( {"top" : this.__ig1.__decallage_page_avant_envoi ,"left" : 0} );\r\n';
            src_client2+='            this.__ig1.__decallage_page_avant_envoi=0;\r\n';
            src_client2+='        }\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
                if(tableau_des_extraits_client[i].nom_methode_client === 'modifier1'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
            }else{
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    modifier1( mat , d , le_colis1=null ){\r\n';
                if(l_update_gere_un_nur !== ''){
                    src_client2+='        if(le_colis1.__xva.hasOwnProperty( \'__nouveau_nur\' )){\r\n';
                    src_client2+='            document.getElementById(\'' + l_update_gere_un_nur + '\').value=le_colis1.__xva.__nouveau_nur;\r\n';
                    src_client2+='        }\r\n';
                }
                src_client2+='        /*\r\n';
                src_client2+='          on recharge la page après modification au besoin\r\n';
                src_client2+='        */\r\n';
                src_client2+='        /*\r\n';
                src_client2+='          let tt=\'pm1(m1(n1(\' + this.moi + \'),f1(page_modification1(' + champ_primaire + '(\' + le_colis1.__xva.page_modification1.__xva[0].T0_' + champ_primaire + ' + \')))))\';\r\n';
                src_client2+='          this.__ig1.executer1(tt , null , null);\r\n';
                src_client2+='        */\r\n';
                src_client2+='        return({__xst:__xsu});\r\n';
                src_client2+='    }\r\n';
            }
        }
        /*
          
          
          
        */
        if(ref_delete !== ''){
            /* tableau_des_extraits_client[extrait_trouve] */
            let liste_des_fonctions_page_confirmation_supprimer1={};
            let indice_methode_page_confirmation_supprimer1=0;
            let mat_cs2=[];
            let lng_cs2=0;
            for(let i in tableau_des_extraits_client){
                if(tableau_des_extraits_client[i].nom_methode_client === 'page_confirmation_supprimer1'){
                    let tableau_des_commentaires_js=[];
                    let obj0=null;
                    try{
                        let le_parseur=window.acorn.Parser;
                        obj0=le_parseur.parse( 'class ___la_classe_bidon{' + tableau_des_extraits_client[i].src_js + '}' , {"ecmaVersion" : 'latest' ,"sourceType" : 'module' ,"ranges" : false ,"onComment" : tableau_des_commentaires_js} );
                    }catch(e){
                        return({
                                "__xst" : __xer ,
                                "__xme" : 'le source javascript de la fonction pour liste n\'a pas pu interprétée correctement' + this.__ig1.nl2( e )
                            });
                    }
                    let obj1=this.#objet_conversionw_ast_js_vers_rev1.traite_ast( obj0.body , tableau_des_commentaires_js , {} );
                    if(obj1.__xst !== __xsu){
                        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                    }
                    let obj2=this.__ig1.__rev1.t2m( obj1.__xva );
                    if(obj2.__xst !== __xsu){
                        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                    }
                    /* matrice page_mod2 */
                    mat_cs2=obj2.__xva;
                    lng_cs2=mat_cs2.length;
                    for( let i=1 ; i < lng_cs2 ; i=mat_cs2[i][12] ){
                        if(mat_cs2[i][1] === 'definition_de_classe' && mat_cs2[i][2] === 'f'){
                            for( let j=i + 1 ; j < lng_cs2 ; j=mat_cs2[j][12] ){
                                if(mat_cs2[j][1] === 'contenu' && mat_cs2[j][2] === 'f'){
                                    for( let k=j + 1 ; k < lng_cs2 ; k=mat_cs2[k][12] ){
                                        if(mat_cs2[k][1] === 'méthode' && mat_cs2[k][2] === 'f'){
                                            for( let l=k + 1 ; l < lng_cs2 ; l=mat_cs2[l][12] ){
                                                if(mat_cs2[l][1] === 'definition' && mat_cs2[l][2] === 'f'){
                                                    for( let m=l + 1 ; m < lng_cs2 ; m=mat_cs2[m][12] ){
                                                        if(mat_cs2[m][1] === 'nom' && mat_cs2[m][2] === 'f'){
                                                            for( let n=m + 1 ; n < lng_cs2 ; n=mat_cs2[n][12] ){
                                                                if(mat_cs2[n][1] === 'page_confirmation_supprimer1' && mat_cs2[n][2] === 'c'){
                                                                    indice_methode_page_confirmation_supprimer1=k;
                                                                    break;
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            if(indice_methode_page_confirmation_supprimer1 > 0){
                                                for( let o=k + 1 ; o < lng_cs2 ; o=mat_cs2[o][12] ){
                                                    if(mat_cs2[o][1] === 'contenu' && mat_cs2[o][2] === 'f'){
                                                        for( let p=o + 1 ; p < lng_cs2 ; p=mat_cs2[p][12] ){
                                                            if(mat_cs2[p][1] === 'fonction' && mat_cs2[p][2] === 'f'){
                                                                let nom_de_la_fonction='';
                                                                for( let q=p + 1 ; q < lng_cs2 ; q=mat_cs2[q][12] ){
                                                                    if(mat_cs2[q][1] === 'definition' && mat_cs2[q][2] === 'f'){
                                                                        for( let r=q + 1 ; r < lng_cs2 ; r=mat_cs2[r][12] ){
                                                                            if(mat_cs2[r][1] === 'nom' && mat_cs2[r][2] === 'f' && mat_cs2[r][8] === 1 && mat_cs2[r + 1][2] === 'c'){
                                                                                nom_de_la_fonction=mat_cs2[r + 1][1];
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                                if(nom_de_la_fonction !== ''){
                                                                    for( let q=p + 1 ; q < lng_cs2 ; q=mat_cs2[q][12] ){
                                                                        if(mat_cs2[q][1] === 'contenu' && mat_cs2[q][2] === 'f'){
                                                                            liste_des_fonctions_page_confirmation_supprimer1[nom_de_la_fonction]=q;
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
                                }
                            }
                        }
                    }
                }
            }
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    page_confirmation_supprimer1(mat , d , le_colis1=null){\r\n';
            src_client2+='        if( !le_colis1.__xva.hasOwnProperty( \'page_confirmation_supprimer1\' )){\r\n';
            src_client2+='            return( this.__ig1.affiche_les_messages({"__xst" : __xer ,"__xme" : \'cet élément n\\\'a pas été trouvé\'}) );\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let tup=le_colis1.__xva.page_confirmation_supprimer1.__xva[0];\r\n';
            src_client2+='        if(tup.T0_' + champ_primaire + ' === undefined){\r\n';
            src_client2+='            return({"__xst" : __xer ,"__xme" : "Attention, le champ T0_' + champ_primaire + ' n\'est pas en sortie dans la requête select "});\r\n';
            src_client2+='        }\r\n';
            src_client2+='        this.__ig1.afficher_le_titre_des_zones( \'vv_ecran_suppression\' , \'entree_module\' , this.DUN_DUNE_ELEMENT_GERE , tup.T0_' + champ_primaire + ' , this.moi , \'' + champ_primaire + '\' );\r\n';
            src_client2+='        let o1=\'\';\r\n';
            let liste_des_champs_a_visualiser_pour_delete=[];
            if(liste_des_champs_visualisation_delete.length === 0){
                /*
                  on prend les champs update si aucun champ visualisation_delete 
                */
                /*
                  liste_des_champs_a_visualiser_pour_delete=liste_des_champs_update
                */
                liste_des_champs_a_visualiser_pour_delete=liste_des_champs_liste_ecran;
            }else{
                liste_des_champs_a_visualiser_pour_delete=liste_des_champs_visualisation_delete;
            }
            for( let i=0 ; i < liste_des_champs_a_visualiser_pour_delete.length ; i++ ){
                if(liste_des_champs_a_visualiser_pour_delete[i].hasOwnProperty( 'nom_variable_session' )
                       && liste_des_champs_a_visualiser_pour_delete[i].nom_variable_session !== ''
                ){
                    continue;
                }
                let nom_du_champ=liste_des_champs_a_visualiser_pour_delete[i].nom_du_champ;
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_a_visualiser_pour_delete[i].hasOwnProperty( 'préfixe_du_champ' )
                       && liste_des_champs_a_visualiser_pour_delete[i].préfixe_du_champ !== 'T0'
                ){
                    continue;
                }
                if(obj_champ.hasOwnProperty( 'champ_pere' )
                       && obj_champ.champ_pere === 'chi_id_utilisateur'
                       && obj_champ.table_mere === 'tbl_utilisateurs'
                ){
                    continue;
                }
                if(obj_champ.genre_numerique_du_champ === 2){
                    continue;
                }
                let entete_bloc_supprimer1='';
                entete_bloc_supprimer1+='        /*\n';
                entete_bloc_supprimer1+='          =====================================================================================\n';
                entete_bloc_supprimer1+='        */\n';
                entete_bloc_supprimer1+='        o1 += \'<div class="yy_edition_champ1">\' ;\r\n';
                entete_bloc_supprimer1+='        o1 += \'    <div class="yy_edition_libelle1">\' ;\r\n';
                entete_bloc_supprimer1+='        o1 += \'        <div>' + obj_champ.meta.libelle_du_champ + '</div>\' ;\r\n';
                entete_bloc_supprimer1+='        o1 += \'    </div>\' ;\r\n';
                entete_bloc_supprimer1+='        o1 += \'    <div class="yy_edition_valeur1">\' ;\r\n';
                let pied_bloc_supprimer1='';
                pied_bloc_supprimer1+='        o1 += \'    </div>\' ;\r\n';
                pied_bloc_supprimer1+='        o1 += \'  </div>\' ;\r\n';
                /*#
                  if(nom_du_champ === 'che_ordre_genre'){
                      debugger;
                  }
                */
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                }
                if(obj_champ.hasOwnProperty( 'table_mere' )
                       && obj_champ.hasOwnProperty( 'champ_pere' )
                       && obj_champ.table_mere !== ''
                       && obj_champ.champ_pere !== ''
                ){
                    let nom_table_mere=this.#obj_bdd[this.#nom_de_la_table].champs[obj_champ.nom_du_champ].table_mere;
                    let nom_du_lien='';
                    if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                        nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                        if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                            nom_du_lien='grandeurs' + puiser_avec;
                        }
                    }else{
                        var nom_de_la_classe_lien='';
                        if(nom_table_mere.substr( 0 , 4 ) === 'tbl_'){
                            nom_de_la_classe_lien=nom_table_mere.substr( 4 );
                        }else{
                            nom_de_la_classe_lien=nom_table_mere;
                        }
                        let exception_grandeur='1';
                        if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                            exception_grandeur='2';
                            if(puiser_avec !== 2){
                                exception_grandeur=parseInt( puiser_avec , 10 );
                            }
                        }
                        nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                    }
                    if(obj_champ.table_mere === 'tbl_grandeurs'){
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "chi_id_basedd" : chi_id_basedd_de_reference ,
                            "chi_id_parametre" : obj_champ.meta.chi_id_parametre ,
                            "nom_du_lien" : nom_du_lien
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_grandeurx2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                    }else{
                        let liste_des_champs_libelles=[];
                        for( let j=0 ; j < les_jointures.length ; j++ ){
                            if(les_jointures[j].alias2 === 'T0'
                                   && les_jointures[j].alias_de_la_table === les_jointures[j].alias1
                                   && obj_champ.nom_du_champ === les_jointures[j].champ2
                            ){
                                if( typeof ( typeof les_jointures[j].libelles_lien) === 'string'){
                                    for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                        liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                                    }
                                }else{
                                    if(Array.isArray( les_jointures[j].libelles_lien ) === true){
                                        for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                            liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                                        }
                                    }else{
                                        debugger;
                                    }
                                }
                            }else if(les_jointures[j].alias1 === 'T0'
                                   && les_jointures[j].alias_de_la_table === les_jointures[j].alias2
                                   && obj_champ.nom_du_champ === les_jointures[j].champ1
                            ){
                                for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                    liste_des_champs_libelles.push( les_jointures[j].alias2 + '_' + les_jointures[j].libelles_lien[k] );
                                }
                            }
                        }
                        if(liste_des_champs_libelles.length === 0){
                            if(obj_champ.hasOwnProperty( 'champ_pere' ) && obj_champ.champ_pere !== ''){
                                /* il faut aller chercher les libelles parents */
                                let les_champs_de_la_table_mere=this.#obj_bdd[obj_champ.table_mere].champs;
                                let trouve=null;
                                for(let j in les_champs_de_la_table_mere){
                                    if(les_champs_de_la_table_mere[j].meta.hasOwnProperty( 'est_libelle_lien' )
                                           && les_champs_de_la_table_mere[j].meta.est_libelle_lien === 1
                                    ){
                                        trouve=j;
                                        break;
                                    }
                                }
                                if(trouve !== null){
                                    /*
                                      on a trouvé un champ lien direct dans la table mère qui joue le role de libellé
                                      il faut aller férifier que la requete select possède ce lien
                                    */
                                    for(let j in liste_des_champs_select){
                                        if(liste_des_champs_select[j].nom_du_champ === trouve && liste_des_champs_select[j].prefixe_du_champ !== 'T0'){
                                            if(trouve === 'chp_cle_grandeur'){
                                                /*
                                                  mais si c'est un champ grandeur, il aurait du être trouvé plus haut
                                                */
                                            }else{
                                                liste_des_champs_libelles.push( liste_des_champs_select[j].prefixe_du_champ + '_' + trouve );
                                            }
                                        }
                                    }
                                }else{
                                    /*
                                      pas de champ lien direct trouvé, on essaie de remonter aux n-y
                                    */
                                    for(let j in les_champs_de_la_table_mere){
                                        if(les_champs_de_la_table_mere[j].hasOwnProperty( 'champ_pere' ) && les_champs_de_la_table_mere[j].champ_pere !== ''){
                                            let les_champs_de_la_table_mere_de_la_table_mere=this.#obj_bdd[les_champs_de_la_table_mere[j].table_mere].champs;
                                            let trouve2=null;
                                            for(let k in les_champs_de_la_table_mere_de_la_table_mere){
                                                if(les_champs_de_la_table_mere_de_la_table_mere[k].meta.hasOwnProperty( 'est_libelle_lien' )
                                                       && les_champs_de_la_table_mere_de_la_table_mere[k].meta.est_libelle_lien === 1
                                                ){
                                                    trouve2=k;
                                                    break;
                                                }
                                            }
                                            if(trouve2 !== null){
                                                for(let k in liste_des_champs_select){
                                                    if(liste_des_champs_select[k].nom_du_champ === trouve2 && liste_des_champs_select[k].prefixe_du_champ !== 'T0'){
                                                        liste_des_champs_libelles.push( liste_des_champs_select[k].prefixe_du_champ + '_' + trouve2 );
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "nom_du_lien" : nom_du_lien ,
                            "liste_des_champs_libelles" : liste_des_champs_libelles
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_autrex2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                    }
                }else if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                }else{
                    if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'VARCHAR'){
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "longueur_du_champ" : obj_champ.longueur_du_champ ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_text2( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'TEXT'){
                        let hauteur_par_defaut=10;
                        if(obj_champ.hasOwnProperty( 'longueur_du_champ' )
                               && !this.__ig1.est_entier( obj_champ.longueur_du_champ )
                               && obj_champ.longueur_du_champ.indexOf( '.' ) > 0
                        ){
                            let tab=obj_champ.longueur_du_champ.split( '.' );
                            if(tab.length >= 0 && this.__ig1.est_num( tab[0] )){
                                hauteur_par_defaut=parseInt( tab[0] , 10 );
                            }
                        }else if(obj_champ.hasOwnProperty( 'longueur_du_champ' ) && this.__ig1.est_entier( obj_champ.longueur_du_champ )){
                            hauteur_par_defaut=parseInt( obj_champ.longueur_du_champ , 10 );
                        }
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "rows" : hauteur_par_defaut ,
                            "cols" : 50
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_textarea2( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'INTEGER'){
                        let lng_size=21;
                        let lng_maxlength=21;
                        if(obj_champ.longueur_du_champ !== ''){
                            lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                            if(lng_maxlength < lng_size){
                                lng_size=lng_maxlength;
                            }
                        }
                        if(obj_champ.genre_numerique_du_champ === 25){
                            src_client2+=entete_bloc_supprimer1;
                            src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_nulle_zero_un_pour_ecran( \'' + obj_champ.nom_du_champ + '\' , tup , \'supprimer11\' );\r\n';
                            src_client2+=pied_bloc_supprimer1;
                        }else if(obj_champ.genre_numerique_du_champ === 5){
                            let a_transmettre={"nom_du_champ" : obj_champ.nom_du_champ ,"__contexte" : 'supprimer1' ,"libelle_du_champ" : obj_champ.meta.libelle_du_champ};
                            src_client2+='            /*\r\n';
                            src_client2+='              =============================================================================================\r\n';
                            src_client2+='            */\r\n';
                            src_client2+='            o1+=this.__ig1.__fnt1.html_edition_zero_un2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }else{
                            let a_transmettre={
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'supprimer1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                "lng_size" : lng_size ,
                                "lng_maxlength" : lng_maxlength
                            };
                            src_client2+='            /*\r\n';
                            src_client2+='              =============================================================================================\r\n';
                            src_client2+='            */\r\n';
                            src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_entier2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'FLOAT'){
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "description_du_champ" : obj_champ.meta.description_du_champ
                        };
                        src_client2+='            /*\r\n';
                        src_client2+='              =============================================================================================\r\n';
                        src_client2+='            */\r\n';
                        src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_float2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'DECIMAL'){
                        let decimal_peut_etre_negatif=0;
                        if(obj_champ.meta.hasOwnProperty( 'decimal_peut_etre_negatif' )
                               && (obj_champ.meta.decimal_peut_etre_negatif === '1'
                                   || obj_champ.meta.decimal_peut_etre_negatif === 1)
                        ){
                            decimal_peut_etre_negatif=1;
                        }
                        let objl=this.calcul_des_longueurs_des_champs_decimaux( obj_champ.longueur_du_champ , decimal_peut_etre_negatif );
                        if(objl.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : objl.__xme});
                        }
                        /* longueur_affichage , longueur_affichage_partie_entiere , longueur_affichage_partie_decimale , dont_nombre_de_decimales */
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "description_du_champ" : obj_champ.meta.description_du_champ ,
                            "nombre_de_decimales" : objl.dont_nombre_de_decimales ,
                            "ldc" : '' + obj_champ.longueur_du_champ ,
                            "longueur_affichage" : objl.longueur_affichage
                        };
                        src_client2+='            /*\r\n';
                        src_client2+='              =============================================================================================\r\n';
                        src_client2+='            */\r\n';
                        src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_decimale2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else{
                        /*
                          AFR
                        */
                        debugger;
                    }
                }
                if(indice_methode_page_confirmation_supprimer1 > 0){
                    if(liste_des_fonctions_page_confirmation_supprimer1.hasOwnProperty( 'ajouter__après__' + obj_champ.nom_du_champ )){
                        let osr1=this.__ig1.__rev1.m2t( mat_cs2 , liste_des_fonctions_page_confirmation_supprimer1['ajouter__après__' + obj_champ.nom_du_champ] );
                        if(osr1.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                        }
                        let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( osr1.__xva , {} );
                        if(obj1.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : 'conversion extrait page_confirmation_supprimer ' + this.__ig1.nl2()});
                        }
                        src_client2+='\r\n        /*\r\n    ==========\r\n      dans source est_extrait dans page_confirmation_supprimer pour ajouter__après__' + obj_champ.nom_du_champ + ' */\r\n' + obj1.__xva;
                    }
                }
            }
            src_client2+='        /*\n';
            src_client2+='          =====================================================================================\n';
            src_client2+='        */\n';
            src_client2+='        o1+=\'      <input type="hidden" id="' + champ_primaire + '" value="\' + tup.T0_' + champ_primaire + ' + \'" />\';\r\n';
            src_client2+='        /*\n';
            src_client2+='          =====================================================================================\n';
            src_client2+='        */\n';
            src_client2+='        let cmd=\'\';\r\n';
            src_client2+='        cmd+=\'liste1(\';\r\n';
            src_client2+='        for(let i in  this.tableau_des_filtres[\'liste1\']){\r\n';
            src_client2+='          if(this.filtres[\'liste1\'][i]!==\'\'){\r\n';
            src_client2+='            cmd+=i+\'(\\\'\'+this.__ig1.fi2(this.filtres[\'liste1\'][i])+\'\\\')\';\r\n';
            src_client2+='          }\r\n';
            src_client2+='        }\r\n';
            src_client2+='        cmd+=\')\';\r\n';
            src_client2+='        let obj2=this.__ig1.__rev1.rev_tm(cmd);\r\n';
            src_client2+='        let jso=JSON.stringify(obj2.__xva);\r\n';
            src_client2+='        o1+=\'<input type="hidden" id="__mat_liste_si_ok" value="\'+this.__ig1.fi2(jso)+\'" />\';\r\n';
            src_client2+='        o1+=\'<div class="yy__bdp1"></div>\';\r\n';
            src_client2+='        this.__ig1.maj_inner1( \'vv_ecran_suppression_zone_contenu\' , o1 );\r\n';
            src_client2+='        this.__ig1.maj_title_htm1(\'suppression \'+this.DUN_DUNE_ELEMENT_GERE);\r\n';
            src_client2+='        if(this.__ig1.stockage_local[\'parametres\'][\'__deverminage\'][\'valeur\']>0){\r\n';
            src_client2+='            this.__ig1.maj_hash(mat,0);\r\n';
            src_client2+='        }\r\n';
            src_client2+='        \r\n';
            src_client2+='        this.__ig1.repositionner_les_boutons_action( \'vv_ecran_suppression_zone_boutons\' );\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
        }
        /*
          =====================================================================================================
        */
        if(ref_select !== '' && avec_page_voir1 === 1){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
                if(tableau_des_extraits_client[i].nom_methode_client === 'afficher_le_contenu_sous_pg_voir1'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
            }else{
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    afficher_le_contenu_sous_pg_voir1( mat , d , le_colis1=null ){\r\n';
                src_client2+='        /' + '* let tup=le_colis1.__xva.page_voir1.__xva[0]; *' + '/\r\n';
                src_client2+='        let o2=\'\';\r\n';
                src_client2+='        if(o2 !== \'\'){\r\n';
                src_client2+='            o2+=\'<div class="yy__bdp1"></div>\';\r\n';
                src_client2+='        }\r\n';
                src_client2+='        document.getElementById( \'vv_ecran_visualisation_zone_complement\' ).innerHTML=o2;\r\n';
                src_client2+='        if(this.__ig1.__decallage_page_avant_envoi > 0){\r\n';
                src_client2+='            try{\r\n';
                src_client2+='                setTimeout( () => {\r\n';
                src_client2+='                        window.scrollTo( {"top" : this.__ig1.__decallage_page_avant_envoi} );\r\n';
                src_client2+='                        this.__ig1.__decallage_page_avant_envoi=0;\r\n';
                src_client2+='                    } , 50 );\r\n';
                src_client2+='            }catch(e){\r\n';
                src_client2+='                debugger;\r\n';
                src_client2+='            }\r\n';
                src_client2+='        }\r\n';
                src_client2+='    }\r\n';
            }
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    page_voir1( mat , d , le_colis1=null ){\r\n';
            src_client2+='        if( !le_colis1.__xva.hasOwnProperty( \'page_voir1\' )){\r\n';
            src_client2+='            return( this.__ig1.affiche_les_messages({"__xst" : __xer ,"__xme" : \'cet élément n\\\'a pas été trouvé\'}) );\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let tup=le_colis1.__xva.page_voir1.__xva[0];\r\n';
            src_client2+='        this.__ig1.afficher_le_titre_des_zones( \'vv_ecran_visualisation\' , \'entree_module\' , this.DUN_DUNE_ELEMENT_GERE , tup.T0_' + champ_primaire + ' , this.moi , \'' + champ_primaire + '\' );\r\n';
            src_client2+='        let o1=\'\';\r\n';
            for( let i=0 ; i < liste_des_champs_select.length ; i++ ){
                if(liste_des_champs_select[i].prefixe_du_champ !== 'T0'){
                    continue;
                }
                if(liste_des_champs_select[i].nom_variable_session !== ''){
                    continue;
                }
                let nom_du_champ=liste_des_champs_select[i].nom_du_champ;
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_select[i].prefixe_du_champ === 'T0' && obj_champ.genre_numerique_du_champ === 2){
                    /* on ne traite pas l'id */
                    continue;
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                    continue;
                }
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                }
                if('fld_cntupd_prestation' === nom_du_champ){
                    debugger;
                }
                let entete_bloc_voir1='';
                entete_bloc_voir1+='        /*\r\n';
                entete_bloc_voir1+='          =====================================================================================\r\n';
                entete_bloc_voir1+='        */\r\n';
                entete_bloc_voir1+='        o1+=\'  <div class="yy_edition_champ1">\' ;\r\n';
                entete_bloc_voir1+='        o1+=\'    <div class="yy_edition_libelle1">\' ;\r\n';
                entete_bloc_voir1+='        o1+=\'      <div>' + obj_champ.meta.libelle_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '</div>\' ;\r\n';
                entete_bloc_voir1+='        o1+=\'    </div>\' ;\r\n';
                entete_bloc_voir1+='        o1+=\'    <div class="yy_edition_valeur1">\' ;\r\n';
                let pied_bloc_voir1='';
                pied_bloc_voir1+='        o1 += \'    </div>\' ;\r\n';
                pied_bloc_voir1+='        o1 += \'  </div>\' ;\r\n';
                if(obj_champ.hasOwnProperty( 'table_mere' )
                       && obj_champ.hasOwnProperty( 'champ_pere' )
                       && obj_champ.table_mere !== ''
                       && obj_champ.champ_pere !== ''
                ){
                    let nom_table_mere=this.#obj_bdd[this.#nom_de_la_table].champs[obj_champ.nom_du_champ].table_mere;
                    let nom_du_lien='';
                    if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                        nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                        if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                            nom_du_lien='grandeurs' + puiser_avec;
                        }
                    }else{
                        var nom_de_la_classe_lien='';
                        if(nom_table_mere.substr( 0 , 4 ) === 'tbl_'){
                            nom_de_la_classe_lien=nom_table_mere.substr( 4 );
                        }else{
                            nom_de_la_classe_lien=nom_table_mere;
                        }
                        let exception_grandeur='1';
                        if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                            exception_grandeur='2';
                            if(puiser_avec !== 2){
                                exception_grandeur=parseInt( puiser_avec , 10 );
                            }
                        }
                        nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                    }
                    if(obj_champ.table_mere === 'tbl_grandeurs'){
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'supprimer1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "chi_id_basedd" : chi_id_basedd_de_reference ,
                            "chi_id_parametre" : obj_champ.meta.chi_id_parametre ,
                            "nom_du_lien" : nom_du_lien
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_grandeurx2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                    }else{
                        let liste_des_champs_libelles=[];
                        for( let j=0 ; j < les_jointures.length ; j++ ){
                            if(les_jointures[j].alias2 === 'T0'
                                   && les_jointures[j].alias_de_la_table === les_jointures[j].alias1
                                   && obj_champ.nom_du_champ === les_jointures[j].champ2
                            ){
                                if( typeof ( typeof les_jointures[j].libelles_lien) === 'string'){
                                    for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                        liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                                    }
                                }else{
                                    if(Array.isArray( les_jointures[j].libelles_lien ) === true){
                                        for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                            liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                                        }
                                    }else{
                                        debugger;
                                    }
                                }
                            }else if(les_jointures[j].alias1 === 'T0'
                                   && les_jointures[j].alias_de_la_table === les_jointures[j].alias2
                                   && obj_champ.nom_du_champ === les_jointures[j].champ1
                            ){
                                for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                    liste_des_champs_libelles.push( les_jointures[j].alias2 + '_' + les_jointures[j].libelles_lien[k] );
                                }
                            }
                        }
                        if(liste_des_champs_libelles.length === 0){
                            if(obj_champ.hasOwnProperty( 'champ_pere' ) && obj_champ.champ_pere !== ''){
                                /* il faut aller chercher les libelles parents */
                                let les_champs_de_la_table_mere=this.#obj_bdd[obj_champ.table_mere].champs;
                                let trouve=null;
                                for(let j in les_champs_de_la_table_mere){
                                    if(les_champs_de_la_table_mere[j].meta.hasOwnProperty( 'est_libelle_lien' )
                                           && les_champs_de_la_table_mere[j].meta.est_libelle_lien === 1
                                    ){
                                        trouve=j;
                                        break;
                                    }
                                }
                                if(trouve !== null){
                                    /*
                                      on a trouvé un champ lien direct dans la table mère qui joue le role de libellé
                                      il faut aller férifier que la requete select possède ce lien
                                    */
                                    for(let j in liste_des_champs_select){
                                        if(liste_des_champs_select[j].nom_du_champ === trouve && liste_des_champs_select[j].prefixe_du_champ !== 'T0'){
                                            if(trouve === 'chp_cle_grandeur'){
                                                /*
                                                  mais si c'est un champ grandeur, il aurait du être trouvé plus haut
                                                */
                                            }else{
                                                liste_des_champs_libelles.push( liste_des_champs_select[j].prefixe_du_champ + '_' + trouve );
                                            }
                                        }
                                    }
                                }else{
                                    /*
                                      pas de champ lien direct trouvé, on essaie de remonter aux n-y
                                    */
                                    for(let j in les_champs_de_la_table_mere){
                                        if(les_champs_de_la_table_mere[j].hasOwnProperty( 'champ_pere' ) && les_champs_de_la_table_mere[j].champ_pere !== ''){
                                            let les_champs_de_la_table_mere_de_la_table_mere=this.#obj_bdd[les_champs_de_la_table_mere[j].table_mere].champs;
                                            let trouve2=null;
                                            for(let k in les_champs_de_la_table_mere_de_la_table_mere){
                                                if(les_champs_de_la_table_mere_de_la_table_mere[k].meta.hasOwnProperty( 'est_libelle_lien' )
                                                       && les_champs_de_la_table_mere_de_la_table_mere[k].meta.est_libelle_lien === 1
                                                ){
                                                    trouve2=k;
                                                    break;
                                                }
                                            }
                                            if(trouve2 !== null){
                                                for(let k in liste_des_champs_select){
                                                    if(liste_des_champs_select[k].nom_du_champ === trouve2 && liste_des_champs_select[k].prefixe_du_champ !== 'T0'){
                                                        liste_des_champs_libelles.push( liste_des_champs_select[k].prefixe_du_champ + '_' + trouve2 );
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'voir1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "nom_du_lien" : nom_du_lien ,
                            "liste_des_champs_libelles" : liste_des_champs_libelles
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_autrex2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                    }
                }else{
                    if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'VARCHAR'){
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'voir1' ,
                            "longueur_du_champ" : obj_champ.longueur_du_champ ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_text2( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'TEXT'){
                        let hauteur_par_defaut=10;
                        if(obj_champ.hasOwnProperty( 'longueur_du_champ' )
                               && !this.__ig1.est_entier( obj_champ.longueur_du_champ )
                               && obj_champ.longueur_du_champ.indexOf( '.' ) > 0
                        ){
                            let tab=obj_champ.longueur_du_champ.split( '.' );
                            if(tab.length >= 0 && this.__ig1.est_num( tab[0] )){
                                hauteur_par_defaut=parseInt( tab[0] , 10 );
                            }
                        }else if(obj_champ.hasOwnProperty( 'longueur_du_champ' ) && this.__ig1.est_entier( obj_champ.longueur_du_champ )){
                            hauteur_par_defaut=parseInt( obj_champ.longueur_du_champ , 10 );
                        }
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'voir1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "rows" : hauteur_par_defaut ,
                            "cols" : 50
                        };
                        src_client2+='        /*\r\n';
                        src_client2+='          =====================================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_textarea2( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'INTEGER'
                           || obj_champ.genre_objet_du_champ.chp_espece_genre === 'FLOAT'
                    ){
                        if('type_d_identifiant_pp' === obj_champ.nom_du_champ){
                            debugger;
                        }
                        if(obj_champ.genre_numerique_du_champ === 25){
                            src_client2+=entete_bloc_voir1;
                            src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_nulle_zero_un_pour_ecran( \'' + obj_champ.nom_du_champ + '\' , tup , \'voir1\' );\r\n';
                            src_client2+=pied_bloc_voir1;
                        }else if(obj_champ.genre_numerique_du_champ === 5){
                            let a_transmettre={
                                 /*  */
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'voir1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ
                            };
                            src_client2+='            /*\r\n';
                            src_client2+='              =============================================================================================\r\n';
                            src_client2+='            */\r\n';
                            src_client2+='            o1+=this.__ig1.__fnt1.html_edition_zero_un2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }else if(obj_champ.genre_objet_du_champ.cht_parmis_genre === null && obj_champ.genre_objet_du_champ.cht_parmis_genre !== ''){
                            let a_transmettre={
                                 /*  */
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'voir1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ
                            };
                            src_client2+='            /*\r\n';
                            src_client2+='              =============================================================================================\r\n';
                            src_client2+='            */\r\n';
                            src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_entier2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                        }else{
                            /*
                              un champ entier qui comporte des valeurs discrètes
                            */
                            src_client2+=entete_bloc_voir1;
                            src_client2+='';
                            src_client2+='        o1 += \'        <input type="text" class="yy_input1" id="' + obj_champ.nom_du_champ + '" value="\' + this.__ig1.fi2(tup.T0_' + obj_champ.nom_du_champ + ' ) + \'" >\'; ;\r\n';
                            src_client2+='        o1+=this.__ig1.__fnt1.boutons_suppression2( \'' + obj_champ.nom_du_champ + '\' );\r\n';
                            src_client2+=pied_bloc_voir1;
                        }
                    }else if(obj_champ.genre_objet_du_champ.chp_espece_genre === 'DECIMAL'){
                        let decimal_peut_etre_negatif=0;
                        if(obj_champ.meta.hasOwnProperty( 'decimal_peut_etre_negatif' )
                               && (obj_champ.meta.decimal_peut_etre_negatif === '1'
                                   || obj_champ.meta.decimal_peut_etre_negatif === 1)
                        ){
                            decimal_peut_etre_negatif=1;
                        }
                        let objl=this.calcul_des_longueurs_des_champs_decimaux( obj_champ.longueur_du_champ , decimal_peut_etre_negatif );
                        if(objl.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : objl.__xme});
                        }
                        /* longueur_affichage , longueur_affichage_partie_entiere , longueur_affichage_partie_decimale , dont_nombre_de_decimales */
                        let a_transmettre={
                            "nom_du_champ" : obj_champ.nom_du_champ ,
                            "__contexte" : 'voir1' ,
                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                            "description_du_champ" : obj_champ.meta.description_du_champ ,
                            "nombre_de_decimales" : objl.dont_nombre_de_decimales ,
                            "longueur_affichage" : objl.longueur_affichage
                        };
                        src_client2+='            /*\r\n';
                        src_client2+='              =============================================================================================\r\n';
                        src_client2+='            */\r\n';
                        src_client2+='            o1+=this.__ig1.__fnt1.html_de_zones_decimale2(  tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                    }else{
                        /*
                          AFR
                        */
                        debugger;
                    }
                }
            }
            src_client2+='        /*\n';
            src_client2+='          =====================================================================================\n';
            src_client2+='        */\n';
            src_client2+='        o1+=\'<div class="yy__bdp1"></div>\';\r\n';
            src_client2+='        this.__ig1.maj_inner1( \'vv_ecran_visualisation_zone_contenu\' , o1 );\r\n';
            src_client2+='        this.afficher_le_contenu_sous_pg_voir1( mat , d , le_colis1 );\r\n';
            src_client2+='        this.__ig1.maj_title_htm1( \'visualisation \' + this.DUN_DUNE_ELEMENT_GERE );\r\n';
            src_client2+='        this.__ig1.maj_hash( mat , 0 );\r\n';
            src_client2+='        \r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
        }
        /*
          
        */
        if(ref_insert !== '' && ref_select !== ''){
            /*
              
            */
            if(sans_bouton_dupliquer1 === 1){
            }else{
                src_serveur_js2+='    /*\r\n';
                src_serveur_js2+='      =============================================================================================================\r\n';
                src_serveur_js2+='      recherche dans la base de données l\'enregistrement à dupliquer.\r\n';
                src_serveur_js2+='    */\r\n';
                src_serveur_js2+='    async page_duplication1( mat , d ,' + champ_primaire + '=null){\r\n';
                src_serveur_js2+='\r\n';
                src_serveur_js2+='        if(' + champ_primaire + '===null){\r\n';
                src_serveur_js2+='\r\n';
                src_serveur_js2+='            const l01=mat.length;\r\n';
                src_serveur_js2+='            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
                src_serveur_js2+='                if(mat[i][1] === \'' + champ_primaire + '\'\r\n';
                src_serveur_js2+='                       && mat[i][2] === \'f\'\r\n';
                src_serveur_js2+='                       && mat[i][8] === 1\r\n';
                src_serveur_js2+='                       && mat[i + 1][2] === \'c\'\r\n';
                src_serveur_js2+='                ){\r\n';
                src_serveur_js2+='                    ' + champ_primaire + '=parseInt( mat[i + 1][1] , 10 );\r\n';
                src_serveur_js2+='                }\r\n';
                src_serveur_js2+='            }\r\n';
                src_serveur_js2+='        }\r\n';
                if(this.chi_id_projet <= 2){
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    if(chi_id_basedd_de_reference === 1){
                        src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                    }else{
                        src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                    }
                }
                src_serveur_js2+='        let tt' + ref_select + '=await this.recup_' + champ_primaire + '( {"T0_' + champ_primaire + '" : ' + champ_primaire + '} , __db1 );\r\n';
                src_serveur_js2+='        if(tt' + ref_select + '.__xst !== __xsu || tt' + ref_select + '.__xva.length !== 1){\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : duplication impossible [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'page_duplication1\']=tt' + ref_select + ';\r\n';
                src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
                src_serveur_js2+='    }\r\n';
            }
        }
        if(ref_select !== '' && avec_page_voir1 === 1){
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async page_voir1( mat , d ){\r\n';
            src_serveur_js2+='        let ' + champ_primaire + '=0;\r\n';
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'' + champ_primaire + '\'\r\n';
            src_serveur_js2+='                   && mat[i][2] === \'f\'\r\n';
            src_serveur_js2+='                   && mat[i][8] === 1\r\n';
            src_serveur_js2+='                   && mat[i + 1][2] === \'c\'\r\n';
            src_serveur_js2+='            ){\r\n';
            src_serveur_js2+='                ' + champ_primaire + '=parseInt( mat[i + 1][1] , 10 );\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        if(' + champ_primaire + ' === 0){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});\r\n';
            src_serveur_js2+='        }\r\n';
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            src_serveur_js2+='        let critere_' + ref_select + '={\r\n';
            src_serveur_js2+='                \'T0_' + champ_primaire + '\' : ' + champ_primaire + ',\r\n';
            /* compléments sélectionner */
            var deja_pris=[champ_primaire];
            src_serveur_js2+='        };\r\n';
            src_serveur_js2+='        let tt' + ref_select + '=await this.__ig1.sql_iij( ' + ref_select + ' , critere_' + ref_select + ' , __db1 );\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'page_voir1\']=tt' + ref_select + ';\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['actions_et_tests_apres_page_voir'] === 1){
                src_serveur_js2+='        let __aetapv=await this.actions_et_tests_apres_page_voir( mat , d , tt' + ref_select + '.__xva[0] , __db1 );\r\n';
                src_serveur_js2+='        if(__aetapv.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : __aetapv.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let __aetapv=await this.actions_et_tests_apres_page_voir( mat , d , tt' + ref_select + '.__xva[0] , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
            src_serveur_js2+='\r\n';
        }
        if(ref_delete !== '' && ref_select !== ''){
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async supprimer1( mat , d ){\r\n';
            src_serveur_js2+='        let nom_formulaire=this.__ig1.donnees_recues.__xva[\'__co1\'];\r\n';
            src_serveur_js2+='        let fo1=this.__ig1.donnees_recues.__xva[\'__fo1\'][nom_formulaire];\r\n';
            src_serveur_js2+='        /**/\r\n';
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            src_serveur_js2+='        let tt' + ref_select + '=await this.recup_' + champ_primaire + '( {"T0_' + champ_primaire + '" : fo1.' + champ_primaire + '} , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_select + '.__xst !== __xsu || tt' + ref_select + '.__xva.length !== 1){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : suppression impossible [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        /*  */\r\n';
            src_serveur_js2+='        await __db1.exec( \'BEGIN TRANSACTION;\' );\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['test_avant_supprimer'] === 1){
                src_serveur_js2+='        let tas=await this.test_avant_supprimer( mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1 );\r\n';
                src_serveur_js2+='        if(tas.__xst !== __xsu){\r\n';
                src_serveur_js2+='            await __db1.exec( \'ROLLBACK;\' );\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : tas.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '*let tas=await this.test_avant_supprimer( mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        let criteres_' + ref_delete + '={/**/\r\n';
            src_serveur_js2+='                \'' + champ_primaire + '\' : fo1.' + champ_primaire + ' ,\r\n';
            src_serveur_js2+='        };\r\n';
            src_serveur_js2+='        let tt' + ref_delete + '=await this.__ig1.sql_iij( ' + ref_delete + ' , criteres_' + ref_delete + ' , __db1 );\r\n';
            src_serveur_js2+='        /**/\r\n';
            src_serveur_js2+='        if(tt' + ref_delete + '.__xst !== __xsu){\r\n';
            src_serveur_js2+='            await __db1.exec( \'ROLLBACK;\' );\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : tt' + ref_delete + '.__xme});\r\n';
            src_serveur_js2+='        }\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['actions_apres_supprimer'] === 1){
                src_serveur_js2+='        let __aavc=await this.actions_apres_supprimer( mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1 );\r\n';
                src_serveur_js2+='        if(__aavc.__xst === __xer){\r\n';
                src_serveur_js2+='            await __db1.exec( \'ROLLBACK;\' );\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : __aavc.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let __aavc=await this.actions_apres_supprimer( mat , d , fo1 , tt' + ref_select + '.__xva[0] , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        /**/\r\n';
            src_serveur_js2+='        await __db1.exec( \'COMMIT;\' );\r\n';
            src_serveur_js2+='        if(fo1.__mat_liste_si_ok !== \'\'){\r\n';
            src_serveur_js2+='            let mat1=JSON.parse( fo1.__mat_liste_si_ok );\r\n';
            src_serveur_js2+='            return( await this.liste1( mat1 , 1 , __db1 ) );\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
            /*
              
            */
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async page_confirmation_supprimer1( mat , d ){\r\n';
            src_serveur_js2+='        let ' + champ_primaire + '=0;\r\n';
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'' + champ_primaire + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                ' + champ_primaire + '=parseInt( mat[i + 1][1] , 10 );\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        if(' + champ_primaire + ' === 0){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});\r\n';
            src_serveur_js2+='        }\r\n';
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            src_serveur_js2+='        let tt' + ref_select + '=await this.recup_' + champ_primaire + '( {"T0_' + champ_primaire + '" : ' + champ_primaire + '} , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_select + '.__xst !== __xsu || tt' + ref_select + '.__xva.length !== 1){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : suppression impossible [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['tests_avant_page_confirmation_supprimer'] === 1){
                src_serveur_js2+='        let obj_tst1=await this.tests_avant_page_confirmation_supprimer( mat , d , tt' + ref_select + '.__xva[0] , __db1 );\r\n';
                src_serveur_js2+='        if(obj_tst1.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return obj_tst1;\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let obj_tst1=await this.tests_avant_page_confirmation_supprimer( mat , d , tt' + ref_select + '.__xva[0] , __db1 ) *' + '/;\r\n';
            }
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'page_confirmation_supprimer1\']=tt' + ref_select + ';\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
            src_serveur_js2+='\r\n';
            /*
            */
        }
        /*
        */
        if(ref_insert !== '' && ref_select !== ''){
            if(sans_bouton_dupliquer1 === 1){
            }else{
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    page_duplication1( mat , d , le_colis1 ){\r\n';
                src_client2+='        this.page_creer1( mat , d , le_colis1.__xva.page_duplication1.__xva[0]);\r\n';
                src_client2+='        return({"__xst" : __xsu});\r\n';
                src_client2+='    }\r\n';
            }
        }
        if(ref_insert !== '' && ref_select !== ''){
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    verifier_creer1( mat , d , données ){\r\n';
            src_client2+='        if(this.__ig1.stockage_local.aspect[\'--supprimer_les_messages_affiches_lors_d_un_envoi_de_colis\'].valeur === 1){\r\n';
            src_client2+='            this.__ig1.supprimer_les_messages();\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let retour_a_la_liste=\'\';\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_client2+='        let __creer_et_dupliquer1=0;\r\n';
            }
            src_client2+='        const l01=mat.length;\r\n';
            src_client2+='        for(let i=d+1;i<l01;i=mat[i][12]){\r\n';
            src_client2+='            if(mat[i][1]===\'retour_a_la_liste\' && mat[i][2]===\'f\' ){\r\n';
            src_client2+='                retour_a_la_liste=\'retour_a_la_liste()\';\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_client2+='            }else if(mat[i][1] === \'__creer_et_dupliquer1\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i+1][2] === \'c\'){\r\n';
                src_client2+='                __creer_et_dupliquer1=parseInt(mat[i+1][1] , 10);\r\n';
            }
            src_client2+='            }\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let co1=données.__co1;\r\n';
            src_client2+='        let fo1=données.__fo1[co1];\r\n';
            var liste_des_conversions=[];
            for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                let nom_du_champ=liste_des_champs_insert[i].nom_du_champ;
                /* liste_des_champs_insert */
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_insert[i].nom_variable_session !== ''){
                    continue;
                }
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                    continue;
                }
                liste_des_conversions.push( obj_champ );
            }
            if(liste_des_conversions.length > 0){
                for( let i=0 ; i < liste_des_conversions.length ; i++ ){
                    let vpd=null;
                    if(liste_des_conversions[i].hasOwnProperty( 'valeur_par_defaut' )){
                        if(liste_des_conversions[i].valeur_par_defaut.toUpperCase() === 'NULL'){
                            vpd=null;
                        }else{
                            vpd=liste_des_conversions[i].valeur_par_defaut;
                        }
                    }else{
                        vpd=undefined;
                    }
                    let nom_du_champ=liste_des_conversions[i].nom_du_champ;
                    if(liste_des_conversions[i].espece_du_champ === 'INTEGER'){
                        les_conversions_create1+='    {';
                        les_conversions_create1+='"nc" : "entier1" ,';
                        les_conversions_create1+='"nz" : \'' + liste_des_conversions[i].nom_du_champ + '\' ,';
                        les_conversions_create1+='"vpd" : ' + vpd + ' ,';
                        les_conversions_create1+='"lib" : \'' + liste_des_conversions[i].meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'';
                        les_conversions_create1+='},\r\n';
                    }else if(liste_des_conversions[i].espece_du_champ === 'FLOAT'){
                        les_conversions_create1+='    {';
                        les_conversions_create1+='"nc" : "float1" ,';
                        les_conversions_create1+='"nz" : \'' + liste_des_conversions[i].nom_du_champ + '\' ,';
                        les_conversions_create1+='"vpd" : ' + vpd + ' , ';
                        les_conversions_create1+='"lib" : \'' + liste_des_conversions[i].meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'';
                        les_conversions_create1+='},\r\n';
                    }else if(liste_des_conversions[i].espece_du_champ === 'DECIMAL'){
                        les_conversions_create1+='    {';
                        les_conversions_create1+='"nc" : "decim1" ,';
                        les_conversions_create1+='"nz" : \'' + liste_des_conversions[i].nom_du_champ + '\' ,';
                        les_conversions_create1+='"vpd" : ' + vpd + ' ,';
                        les_conversions_create1+='"ldc" : \'' + liste_des_conversions[i].longueur_du_champ + '\' ,';
                        les_conversions_create1+='"lib" : \'' + liste_des_conversions[i].meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'';
                        les_conversions_create1+='},\r\n';
                    }
                }
            }
            if(les_conversions_create1 !== ''){
                src_client2+='        /* conversion des données numériques verifier_creer début */\r\n';
                src_client2+='        let __les_convertions=[\r\n';
                src_client2+='            /*  */';
                src_client2+=les_conversions_create1;
                src_client2+='        ];\r\n';
                src_client2+='        let __obj_convertions=this.__ig1.__fnt1.convertir_les_zonnes_saisies( __les_convertions , fo1 );\r\n';
                src_client2+='        if(__obj_convertions.__xst !== __xsu){\r\n';
                src_client2+='            return({"__xst" : __xsu});\r\n';
                src_client2+='        }\r\n';
                src_client2+='        /* conversion des données numériques verifier_creer fin */\r\n';
            }
            for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                let nom_du_champ=liste_des_champs_insert[i].nom_du_champ;
                /* liste_des_champs_insert */
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                if(liste_des_champs_insert[i].nom_variable_session !== ''){
                    continue;
                }
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                }
                if(obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                       || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1
                ){
                }else{
                    /* if(obj_champ.genre_objet_du_champ.che_est_obligatoire_genre === 1 || obj_champ.hasOwnProperty('non_nulle') && obj_champ.non_nulle===true ){ */
                    if(obj_champ.non_nulle === true){
                        if(obj_champ.genre_objet_du_champ.che_est_parmis_genre === 1){
                        }else{
                            if(obj_champ.espece_du_champ === 'VARCHAR'){
                                les_tests_standarts_creer1+='{ nt : \'non_vide1\' , nz : "' + nom_du_champ + '" , lib : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\' ,"ldc" : \'' + (obj_champ.longueur_du_champ === undefined ? ( '' ) : ( obj_champ.longueur_du_champ )) + '\'},\r\n';
                            }else{
                                les_tests_standarts_creer1+='{ nt : \'non_vide1\' , nz : "' + nom_du_champ + '" , lib : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\'},\r\n';
                            }
                        }
                    }
                    if(obj_champ.genre_objet_du_champ.che_est_parmis_genre === 1){
                        let objt0=this.__ig1.__rev1.rev_tm( obj_champ.genre_objet_du_champ.cht_parmis_genre , true );
                        if(objt0.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : 'erreur de conversion de cht_parmis_genre ' + this.__ig1.nl2()});
                        }
                        let mat0=objt0.__xva;
                        let tab0=[];
                        let l01=mat0.length;
                        les_tests_standarts_creer1+='        {';
                        les_tests_standarts_creer1+='"nt" : \'parmis1\' ,';
                        les_tests_standarts_creer1+='"nz" : "' + nom_du_champ + '" ,';
                        les_tests_standarts_creer1+='"lib" : \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\' ,';
                        let les_tests_creer_tab='';
                        let nb_tab=0;
                        for( let j=1 ; j < l01 ; j=mat0[j][12] ){
                            if(mat0[j][2] === 'c' && mat0[j][8] === 0){
                                nb_tab++;
                                if(mat0[j][4] === 0){
                                    /* constante */
                                    les_tests_creer_tab+='' + mat0[j][1] + ' ,\r\n';
                                }else if(mat0[j][4] === 1){
                                    /* apostrophe ou constante */
                                    les_tests_creer_tab+='\'' + mat0[j][1] + '\' ,\r\n';
                                }else if(mat0[j][4] === 3){
                                    /* guillemet */
                                    les_tests_creer_tab+='"' + mat0[j][1] + '" ,\r\n';
                                }else if(mat0[j][4] === 2){
                                    les_tests_creer_tab+='`' + mat0[j][1] + '` ,\r\n';
                                }else{
                                    /* est-ce bien normal ? */
                                    debugger;
                                }
                            }
                        }
                        if(nb_tab > 4){
                            les_tests_standarts_creer1+='"p" : [ /* tbel */';
                        }else{
                            les_tests_standarts_creer1+='"p" : [';
                        }
                        les_tests_standarts_creer1+=les_tests_creer_tab + '] },\r\n';
                    }
                }
            }
            if(les_tests_standarts_creer1 !== ''){
                src_client2+='        let __les_tests=[\r\n';
                src_client2+='            /*  */\r\n';
                src_client2+=les_tests_standarts_creer1;
                src_client2+='        ];\r\n';
                src_client2+='        let __obj_tests=this.__ig1.__fnt1.tester_les_zonnes_saisies(__les_tests , fo1);\r\n';
                src_client2+='        if(__obj_tests.__xst !== __xsu){\r\n';
                src_client2+='            return __obj_tests;\r\n';
                src_client2+='        }\r\n';
            }
            for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                if(liste_des_champs_insert[i].nom_variable_session !== ''){
                    continue;
                }
                let nom_du_champ=liste_des_champs_insert[i].nom_du_champ;
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                }
                if(obj_champ.genre_objet_du_champ
                       && (obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                           || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                           || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1)
                ){
                    /*
                      pas de test pour ces cas
                    */
                }else{
                    if(false
                           && (obj_champ.genre_numerique_du_champ === 95
                               || obj_champ.genre_numerique_du_champ === 96
                               || obj_champ.genre_numerique_du_champ === 98)
                    ){
                        les_tests_particuliers_client_creer2+='        if(fo1.' + nom_du_champ + ' !== null && fo1.' + nom_du_champ + ' !== \'\'){\r\n';
                        if(obj_champ.genre_numerique_du_champ === 95 || obj_champ.genre_numerique_du_champ === 96){
                            les_tests_particuliers_client_creer2+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' , true );\r\n';
                        }else{
                            les_tests_particuliers_client_creer2+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' );\r\n';
                        }
                        les_tests_particuliers_client_creer2+='            if(obj1.__xst!==__xsu){\r\n';
                        les_tests_particuliers_client_creer2+='                this.__ig1.ajoute_message({ __xst : __xer, __xme : \'le contenu de "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '" n\\\'est pas dans un format rev valide\'  });\r\n';
                        les_tests_particuliers_client_creer2+='                this.__ig1.affiche_les_messages();\r\n';
                        les_tests_particuliers_client_creer2+='                this.__ig1.retablir_les_boutons_masques();\r\n';
                        les_tests_particuliers_client_creer2+='                try{\r\n';
                        les_tests_particuliers_client_creer2+='                    document.getElementById(\'' + nom_du_champ + '\').focus();\r\n';
                        les_tests_particuliers_client_creer2+='                }catch{}\r\n';
                        les_tests_particuliers_client_creer2+='                return({__xst:__xsu})\r\n';
                        les_tests_particuliers_client_creer2+='            }\r\n';
                        les_tests_particuliers_client_creer2+='        }\r\n';
                        /*  */
                        les_tests_particuliers_serveur_creer2+='        if(fo1.' + nom_du_champ + ' !== null && fo1.' + nom_du_champ + ' !== \'\'){\r\n';
                        if(obj_champ.genre_numerique_du_champ === 95 || obj_champ.genre_numerique_du_champ === 96){
                            les_tests_particuliers_serveur_creer2+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' , true );\r\n';
                        }else{
                            les_tests_particuliers_serveur_creer2+='            let obj1=this.__ig1.__rev1.rev_tm( fo1.' + nom_du_champ + ' );\r\n';
                        }
                        les_tests_particuliers_serveur_creer2+='            if(obj1.__xst!==__xsu){\r\n';
                        les_tests_particuliers_serveur_creer2+='                return({"__xst" : __xer , "__xme" : \'le contenu de "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '" n\\\'est pas dans un format rev valide\'  });\r\n';
                        les_tests_particuliers_serveur_creer2+='            }\r\n';
                        les_tests_particuliers_serveur_creer2+='        }\r\n';
                    }
                    if(obj_champ.genre_objet_du_champ && obj_champ.genre_objet_du_champ.cht_fonctions_genre !== null){
                        let deja_mis=false;
                        for( let j=0 ; j < liste_des_conversions.length ; j++ ){
                            if(liste_des_conversions[j].nom_du_champ === nom_du_champ){
                                deja_mis=true;
                                break;
                            }
                        }
                        if(deja_mis === false){
                            liste_des_conversions.push( obj_champ );
                        }
                        var obj1=this.__ig1.__rev1.rev_tm( obj_champ.genre_objet_du_champ.cht_fonctions_genre );
                        if(obj1.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                        }
                        let mat1=obj1.__xva;
                        let l01=mat1.length;
                        for( let j=1 ; j < l01 ; j=mat1[j][12] ){
                            if(mat1[j][2] === 'f'){
                                les_tests_particuliers_client_creer2+='        let __test_' + i + '_' + j + '=this.__ig1.__fnts_c_et_s.' + mat1[j][1] + '(';
                                les_tests_particuliers_serveur_creer2+='        let __test_' + i + '_' + j + '=this.__ig1.__fnts_c_et_s.' + mat1[j][1] + '(';
                                if(mat1[j][8] === 0){
                                }else{
                                    for( let k=j + 1 ; k < l01 ; k=mat1[k][12] ){
                                        if(mat1[k][2] === 'c'){
                                            if(mat1[k][4] === 0){
                                                les_tests_particuliers_client_creer2+=mat1[k][1] + ',';
                                                les_tests_particuliers_serveur_creer2+=mat1[k][1] + ',';
                                            }else if(mat1[k][4] === 1){
                                                les_tests_particuliers_client_creer2+='\'' + mat1[k][1].replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\',';
                                                les_tests_particuliers_serveur_creer2+='\'' + mat1[k][1].replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\',';
                                            }else{
                                                /* afr */
                                                debugger;
                                                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                                            }
                                        }else{
                                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                                        }
                                    }
                                }
                                les_tests_particuliers_client_creer2+='fo1.' + nom_du_champ + ' , \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\');\r\n';
                                les_tests_particuliers_client_creer2+='        if(__test_' + i + '_' + j + '.__xst!==__xsu){\r\n';
                                les_tests_particuliers_client_creer2+='            return __test_' + i + '_' + j + ';\r\n';
                                /*#
                                  les_tests_particuliers_client_creer2+='            this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : __test_' + i + '_' + j + '.__xme} );\r\n';
                                  les_tests_particuliers_client_creer2+='            this.__ig1.affiche_les_messages();\r\n';
                                  les_tests_particuliers_client_creer2+='            this.__ig1.retablir_les_boutons_masques();\r\n';
                                  les_tests_particuliers_client_creer2+='            try{\r\n';
                                  les_tests_particuliers_client_creer2+='              document.getElementById(\'' + nom_du_champ + '\').focus();\r\n';
                                  les_tests_particuliers_client_creer2+='            }catch{}\r\n';
                                  les_tests_particuliers_client_creer2+='            return({__xst:__xsu})\r\n';
                                */
                                les_tests_particuliers_client_creer2+='        }\r\n';
                                les_tests_particuliers_serveur_creer2+='fo1.' + nom_du_champ + ' , \'' + obj_champ.meta.libelle_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\');\r\n';
                                les_tests_particuliers_serveur_creer2+='        if(__test_' + i + '_' + j + '.__xst!==__xsu){\r\n';
                                les_tests_particuliers_serveur_creer2+='            return( {"__xst" : __xer ,"__xme" : __test_' + i + '_' + j + '.__xme} );\r\n';
                                les_tests_particuliers_serveur_creer2+='        }\r\n';
                            }else{
                                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                            }
                        }
                    }
                }
            }
            src_client2+=les_tests_particuliers_client_creer2;
            src_client2+='        let __fo1={};\r\n';
            src_client2+='        __fo1[co1]=fo1;\r\n';
            src_client2+='        this.__ig1.envoyer_un_colis_au_worker( {/**/\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_client2+='            "__xac" : \'pm1(m1(n1(\'+this.moi+\'),f1(creer1(__creer_et_dupliquer1(\' + __creer_et_dupliquer1 + \'),\'+retour_a_la_liste+\'))))\',\r\n';
            }else{
                src_client2+='            "__xac" : \'pm1(m1(n1(\'+this.moi+\'),f1(creer1(\'+retour_a_la_liste+\'))))\',\r\n';
            }
            src_client2+='            "__xva" : { "__fo1" : __fo1 , "__co1" : co1 }\r\n';
            src_client2+='        } );\r\n';
            src_client2+='        return({__xst:__xsu})\r\n';
            src_client2+='    }\r\n';
        }
        /*
          
          
        */
        if(ref_select !== '' && ref_insert !== ''){
            /*
              js serveur
            */
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async creer1( mat , d ){\r\n';
            src_serveur_js2+='        let retour_a_la_liste=false;\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_serveur_js2+='        let __creer_et_dupliquer1=0;\r\n';
            }
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'retour_a_la_liste\' && mat[i][2] === \'f\'){\r\n';
            src_serveur_js2+='                retour_a_la_liste=true;\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_serveur_js2+='            }else if(mat[i][1] === \'__creer_et_dupliquer1\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                src_serveur_js2+='                __creer_et_dupliquer1=parseInt( mat[i + 1][1] , 10 );\r\n';
            }
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        let nom_formulaire=this.__ig1.donnees_recues.__xva[\'__co1\'];\r\n';
            src_serveur_js2+='        let fo1=this.__ig1.donnees_recues.__xva[\'__fo1\'][nom_formulaire];\r\n';
            if(les_conversions_create1 !== ''){
                src_serveur_js2+='        /* convertion des données verifier_creer début */\r\n';
                src_serveur_js2+='        let __les_convertions=[\r\n';
                src_serveur_js2+='            /*  */';
                src_serveur_js2+=les_conversions_create1;
                src_serveur_js2+='        ];\r\n';
                src_serveur_js2+='        let __obj_convertions=this.__ig1.__fnt1.convertir_les_zonnes_saisies( __les_convertions , fo1 );\r\n';
                src_serveur_js2+='        if(__obj_convertions.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return({"__xst" : __xsu});\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        /* convertion des données verifier_creer fin */\r\n';
            }
            if(les_tests_standarts_creer1 !== ''){
                src_serveur_js2+='        let __les_tests=[\r\n';
                src_serveur_js2+='            /*  */\r\n';
                src_serveur_js2+=les_tests_standarts_creer1;
                src_serveur_js2+='        ];\r\n';
                src_serveur_js2+='        let __obj_tests=this.__ig1.__fnt1.tester_les_zonnes_saisies(__les_tests , fo1);\r\n';
                src_serveur_js2+='        if(__obj_tests.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return __obj_tests;\r\n';
                src_serveur_js2+='        }\r\n';
            }
            src_serveur_js2+=les_tests_particuliers_serveur_creer2;
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='        let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['tests_avant_creer'] === 1){
                src_serveur_js2+='        let __tac=await this.tests_avant_creer( mat , d , fo1 , __db1 );\r\n';
                src_serveur_js2+='        if(__tac.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : __tac.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let __tac=await this.tests_avant_creer( mat , d , fo1 , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        let criteres_' + ref_insert + '={\r\n';
            src_serveur_js2+='            donnees :[{\r\n';
            for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                if(liste_des_champs_insert[i].nom_variable_session !== ''){
                    continue;
                }
                let nom_du_champ=liste_des_champs_insert[i].nom_du_champ;
                let obj_champ=this.#obj_table.champs[nom_du_champ];
                /*
                  if(nom_du_champ === 'fld_id_commercial_client'){
                  debugger
                  }
                */
                let reference_externe_base='';
                let reference_externe_table='';
                let reference_externe_champ='';
                if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                    reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                    reference_externe_table=obj_champ.meta.reference_externe_table;
                    reference_externe_champ=obj_champ.meta.reference_externe_champ;
                    /*
                      this.#les_bases
                    */
                }
                if(obj_champ.genre_objet_du_champ
                       && (obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                           || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                           || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1)
                ){
                    /*
                      rien ici
                    */
                }else{
                    if(liste_des_champs_insert[i].nom_variable_session !== ''){
                        src_serveur_js2+='                    \'' + nom_du_champ + '\' : this.__ig1.donnees_retournees.' + liste_des_champs_insert[i].nom_variable_session + ',\n';
                    }else{
                        if(obj_champ.non_nulle === false){
                            src_serveur_js2+='                    \'' + nom_du_champ + '\' : fo1.' + nom_du_champ + ' === \'\' ? ( null ) : ( fo1.' + nom_du_champ + ' ),\n';
                        }else{
                            src_serveur_js2+='                    \'' + nom_du_champ + '\' : fo1.' + nom_du_champ + ' ,\n';
                        }
                    }
                }
            }
            src_serveur_js2+='            }]\r\n';
            src_serveur_js2+='        };\r\n';
            src_serveur_js2+='        /**/\r\n';
            src_serveur_js2+='        await __db1.exec(\'BEGIN TRANSACTION;\');\r\n';
            src_serveur_js2+='        let tt' + ref_insert + '=await this.__ig1.sql_iij( ' + ref_insert + ' , criteres_' + ref_insert + ' , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_insert + '.__xst !== __xsu || tt' + ref_insert + '[\'changements\'] !== 1){\r\n';
            src_serveur_js2+='            await __db1.exec( \'ROLLBACK;\' );\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : tt' + ref_insert + '.__xme + \' l\\\'insertion a échoué [\' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['action_apres_creer'] === 1){
                src_serveur_js2+='        let __aapc=await this.action_apres_creer( mat , d , tt' + ref_insert + '[\'nouvel_id\'] , fo1 , __db1 );\r\n';
                src_serveur_js2+='        if(__aapc.__xst === __xer){\r\n';
                src_serveur_js2+='            await __db1.exec( \'ROLLBACK;\' );\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : __aapc.__xme});\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let __aapc=await this.action_apres_creer( mat , d , tt' + ref_insert + '[\'nouvel_id\'] , fo1 , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        await __db1.exec(\'COMMIT;\');\r\n';
            src_serveur_js2+='        if(retour_a_la_liste===true && fo1.__mat_liste_si_ok !== \'\'){\r\n';
            src_serveur_js2+='            let mat1=JSON.parse( fo1.__mat_liste_si_ok );\r\n';
            src_serveur_js2+='            await this.liste1( mat1 , 1 , __db1 );\r\n';
            src_serveur_js2+='        }else{\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_serveur_js2+='            if(__creer_et_dupliquer1 !== 0){\r\n';
                src_serveur_js2+='                let cmd=\'\';\r\n';
                src_serveur_js2+='                cmd+=\'m1(n1(\' + this.moi + \'),f1(page_creer1(\';\r\n';
                src_serveur_js2+='                cmd+=\'__creer_et_dupliquer1(\' + __creer_et_dupliquer1 + \')\';\r\n';
                for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                    let le_champ=liste_des_champs_insert[i];
                    if(le_champ.nom_variable_session !== ''){
                        continue;
                    }
                    let genu=le_champ.champ_dans_la_base.genre_numerique_du_champ;
                    if(genu === 14 || genu === 16 || genu === 15){
                        /* dtc, dtm, nur */
                        continue;
                    }
                    if(le_champ.champ_dans_la_base.espece_du_champ === 'VARCHAR' || le_champ.champ_dans_la_base.espece_du_champ === 'TEXT'){
                        src_serveur_js2+='                cmd+=\',' + le_champ.nom_du_champ + '(\\\'\' + fo1.' + le_champ.nom_du_champ + '.replace(/\\\\/g,\'\\\\\\\\\').replace(/\\\'/g,\'\\\\\\\'\') + \'\\\')\';\r\n';
                    }else{
                        src_serveur_js2+='                cmd+=\',' + le_champ.nom_du_champ + '(\' + fo1.' + le_champ.nom_du_champ + ' + \')\';\r\n';
                    }
                }
                src_serveur_js2+='                cmd+=\',fld_indice_ds_lot(\' + (fo1.fld_indice_ds_lot + 1) + \')\';\r\n';
                src_serveur_js2+='                cmd+=\',fld_fil_id(\' + fo1.fld_fil_id + \')\';\r\n';
                src_serveur_js2+='                cmd+=\')))\';\r\n';
                src_serveur_js2+='                this.__ig1.donnees_retournees.__xac=cmd;\r\n';
                src_serveur_js2+='                let obj1=this.__ig1.__rev1.t2m( cmd );\r\n';
                src_serveur_js2+='                if(obj1.__xst !== __xsu){\r\n';
                src_serveur_js2+='                    return({"__xst" : __xer ,"__xme" : \' la __creer_et_dupliquer1 a echoué [\' + this.__ig1.nl2() + \']\'});\r\n';
                src_serveur_js2+='                }\r\n';
                src_serveur_js2+='                let tt' + ref_select + '=await this.recup_' + champ_primaire + '( {"T0_' + champ_primaire + '" : tt' + ref_insert + '[\'nouvel_id\']} , __db1 );\r\n';
                src_serveur_js2+='                if(tt' + ref_select + '.__xst !== __xsu || tt' + ref_select + '.__xva.length !== 1){\r\n';
                src_serveur_js2+='                    return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
                src_serveur_js2+='                }\r\n';
                src_serveur_js2+='                for(let i in tt' + ref_select + '.__xva[0]){\r\n';
                src_serveur_js2+='                    this.__ig1.donnees_retournees[i]=tt' + ref_select + '.__xva[0][i];\r\n';
                src_serveur_js2+='                }\r\n';
                src_serveur_js2+='                await this.page_creer1( obj1.__xva , 5 , __db1 );\r\n';
                src_serveur_js2+='            }else{\r\n';
                src_serveur_js2+='                await this.page_modification1( mat , d , tt2332[\'nouvel_id\'] , __db1 );\r\n';
                src_serveur_js2+='            }\r\n';
            }else{
                src_serveur_js2+='            await this.page_modification1( mat , d , tt' + ref_insert + '[\'nouvel_id\'] , __db1 );\r\n';
            }
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
        }
        if(ref_select !== '' && ref_insert !== ''){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'page_creer1'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                src_serveur_js2+='    /*\r\n';
                src_serveur_js2+='      =============================================================================================================\r\n';
                src_serveur_js2+='    */\r\n';
                src_serveur_js2+='    async page_creer1( mat , d , __db1=null ){\r\n';
                src_serveur_js2+='        /*#\r\n';
                src_serveur_js2+='          page optionnelle si on veut vérifier quelque chose avant de créer un projet\r\n';
                src_serveur_js2+='          dans ce cas, dans le lien de la page, il faudra remplacer :\r\n';
                src_serveur_js2+='               m1(n1(\'+this.moi+\'),f1(page_creer1()))\r\n';
                src_serveur_js2+='          par :\r\n';
                src_serveur_js2+='          pm1( m1(n1(\'+this.moi+\'),f1(page_creer1())) )\r\n';
                src_serveur_js2+='        */\r\n';
                if(avec_creer_et_dupliquer1 === 1){
                    src_serveur_js2+='        let __creer_et_dupliquer1=0;\r\n';
                    for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                        let le_champ=liste_des_champs_insert[i];
                        if(le_champ.nom_variable_session !== ''){
                            continue;
                        }
                        let genu=le_champ.champ_dans_la_base.genre_numerique_du_champ;
                        if(genu === 14 || genu === 16 || genu === 15){
                            /* dtc, dtm, nur */
                            continue;
                        }
                        if(le_champ.champ_dans_la_base.espece_du_champ === 'VARCHAR' || le_champ.champ_dans_la_base.espece_du_champ === 'TEXT'){
                            src_serveur_js2+='        let ' + le_champ.nom_du_champ + '=\'\';\r\n';
                        }else{
                            src_serveur_js2+='        let ' + le_champ.nom_du_champ + '=0;\r\n';
                        }
                    }
                    src_serveur_js2+='        const l01=mat.length;\r\n';
                    src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
                    src_serveur_js2+='            if(mat[i][1] === \'__creer_et_dupliquer1\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                    src_serveur_js2+='                __creer_et_dupliquer1=parseInt( mat[i + 1][1] , 10 );\r\n';
                    for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                        let le_champ=liste_des_champs_insert[i];
                        if(le_champ.nom_variable_session !== ''){
                            continue;
                        }
                        let genu=le_champ.champ_dans_la_base.genre_numerique_du_champ;
                        if(genu === 14 || genu === 16 || genu === 15){
                            /* dtc, dtm, nur */
                            continue;
                        }
                        if(le_champ.champ_dans_la_base.espece_du_champ === 'VARCHAR' || le_champ.champ_dans_la_base.espece_du_champ === 'TEXT'){
                            src_serveur_js2+='            }else if(mat[i][1] === \'' + le_champ.nom_du_champ + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                            src_serveur_js2+='                ' + le_champ.nom_du_champ + '=mat[i + 1][1];\r\n';
                        }else{
                            if(le_champ.champ_dans_la_base.espece_du_champ === 'FLOAT' || le_champ.champ_dans_la_base.espece_du_champ === 'DECIMAL'){
                                src_serveur_js2+='            }else if(mat[i][1] === \'' + le_champ.nom_du_champ + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                                src_serveur_js2+='                ' + le_champ.nom_du_champ + '=parseFloat( mat[i + 1][1] );\r\n';
                            }else{
                                src_serveur_js2+='            }else if(mat[i][1] === \'' + le_champ.nom_du_champ + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                                src_serveur_js2+='                ' + le_champ.nom_du_champ + '=parseInt( mat[i + 1][1] , 10 );\r\n';
                            }
                        }
                    }
                    src_serveur_js2+='            }\r\n';
                    src_serveur_js2+='        }\r\n';
                    src_serveur_js2+='\r\n';
                }
                if(this.chi_id_projet <= 2){
                    src_serveur_js2+='        if(__db1 === null){\r\n';
                    src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                    src_serveur_js2+='        }\r\n';
                }else{
                    if(chi_id_basedd_de_reference === 1){
                        src_serveur_js2+='        if(__db1 === null){\r\n';
                        src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                        src_serveur_js2+='        }\r\n';
                    }else{
                        src_serveur_js2+='        if(__db1 === null){\r\n';
                        src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                        src_serveur_js2+='        }\r\n';
                    }
                }
                src_serveur_js2+='        /* on peut initialiser une valeur ici, par exemple : */\r\n';
                src_serveur_js2+='        /* this.__ig1.donnees_retournees.__xva[\'xxxxx\']=\'xxxxx\'; */\r\n';
                src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
                src_serveur_js2+='    }\r\n';
            }
        }
        if(ref_liste_ecran !== '' && pour_sous_liste_uniquement === 0){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'traitements_apres_liste1'){
                    liste_des_methodes_serveur_normalisees_present_ou_absent['traitements_apres_liste1']=1;
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                /*#
                  src_serveur_js2+='    /'+'*\r\n';
                  src_serveur_js2+='      =============================================================================================================\r\n';
                  src_serveur_js2+='    *'+'/\r\n';
                  src_serveur_js2+='    async traitements_apres_liste1(mat , d , fo1 , __xva_apres , __db1){\r\n';
                  src_serveur_js2+='        return{__xst:__xsu};\r\n';
                  src_serveur_js2+='    }\r\n';
                */
            }
            /* est_une_grandeur */
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async filtre1( mat , d , __db1=null ){\r\n';
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        let option_de_13=\'\';\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'de_13\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i+1][2] === \'c\'){\r\n';
            src_serveur_js2+='                option_de_13=\'de_13(\' + mat[i+1][1] + \')\';\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        const __nbMax=40;\r\n';
            src_serveur_js2+='        let __num_page=0;\r\n';
            src_serveur_js2+='        const formulaire=this.__ig1.__fnt1.debut_filtre1( mat , d , \'liste1\' );\r\n';
            src_serveur_js2+='        if(!formulaire.hasOwnProperty( \'__num_page\' ) || !this.__ig1.est_num( formulaire.__num_page )){\r\n';
            src_serveur_js2+='            __num_page=0;\r\n';
            src_serveur_js2+='        }else{\r\n';
            src_serveur_js2+='            __num_page=parseInt( formulaire.__num_page , 10 );\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        let __debut=__num_page * __nbMax;\r\n';
            src_serveur_js2+='        let criteres_' + ref_liste_ecran + '={\r\n';
            src_serveur_js2+='             /*  */\r\n';
            src_serveur_js2+='            "quantitee" : __nbMax ,\r\n';
            src_serveur_js2+='            "debut" : __debut\r\n';
            src_serveur_js2+='        };\r\n';
            src_serveur_js2+='        if( formulaire.hasOwnProperty( \'__ordre_de_tri_de_la_liste1\' ) && formulaire.__ordre_de_tri_de_la_liste1 !== \'\' ){\r\n';
            src_serveur_js2+='            formulaire.__ordre_de_tri_de_la_liste1=formulaire.__ordre_de_tri_de_la_liste1.replace( /&quot;/g , \'"\' )\r\n';
            src_serveur_js2+='        }\r\n';
            if(table_reference_est_table_virtuelle.length === 2){
                src_serveur_js2+='        let les_match=\'\';\r\n';
                for(let i in liste_des_champs_condition_liste_ecran){
                    let elem=liste_des_champs_condition_liste_ecran[i];
                    src_serveur_js2+='        if(';
                    src_serveur_js2+='formulaire[\'' + elem.préfixe_du_champ + '_\' + \'' + elem.nom_du_champ + '\'] ';
                    src_serveur_js2+='&& formulaire[\'' + elem.préfixe_du_champ + '_\' + \'' + elem.nom_du_champ + '\']!== \'\' ';
                    src_serveur_js2+='&& formulaire[\'' + elem.préfixe_du_champ + '_\' + \'' + elem.nom_du_champ + '\']!== null';
                    src_serveur_js2+='){\r\n';
                    src_serveur_js2+='            les_match+=\' {' + elem.nom_du_champ + '}:\'+formulaire[\'' + elem.préfixe_du_champ + '_\' + \'' + elem.nom_du_champ + '\'].replace( /\\-/g ,\' \' ).replace( /\\\'/g ,\' \' )+\'*\'\r\n';
                    src_serveur_js2+='        }\r\n';
                }
                src_serveur_js2+='        if(les_match !==\'\'){\r\n';
                src_serveur_js2+='            criteres_' + ref_liste_ecran + '[\'les_match\']=les_match;\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        for(let i in formulaire){\r\n';
                src_serveur_js2+='            if(i !== \'__num_page\'){\r\n';
                src_serveur_js2+='                criteres_' + ref_liste_ecran + '[i]=formulaire[i];\r\n';
                src_serveur_js2+='            }\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        if(this.__ig1.donnees_recues.__xva.hasOwnProperty(\'__complements_sous_liste\')){\r\n';
                src_serveur_js2+='            for( let i in this.__ig1.donnees_recues.__xva.__complements_sous_liste){\r\n';
                src_serveur_js2+='                criteres_' + ref_liste_ecran + '[i]=this.__ig1.donnees_recues.__xva.__complements_sous_liste[i];\r\n';
                src_serveur_js2+='            }\r\n';
                src_serveur_js2+='        }\r\n';
                let champs_en_session='';
                let liste_des_champs='';
                if(champs_en_session !== ''){
                    src_serveur_js2+='            /* debut ==== on force le(s) champ(s) en session =============================== */\r\n';
                    src_serveur_js2+=champs_en_session;
                    src_serveur_js2+='            /* fin ====== on force le(s) champ(s) en session =============================== */\r\n';
                    this.__ig1.ajoute_message( {
                            "__xst" : __xal ,
                            "__xme" : 'Attention il y a des valeurs en session, <br />c\'est peut être normal ( par exemple tâches de l\'utilisateur courant ) mais c\'est à vérifier<br />liste = ' + liste_des_champs.substr( 1 ) + '<br />' + this.__ig1.__rev1.nl2()
                        } );
                    this.__ig1.affiche_les_messages();
                }
            }
            src_serveur_js2+='        if(__db1===null){\r\n';
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            /*#
              if(this.chi_id_projet <= 3){
                  src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_de_travail );\r\n';
              }else{
                  src_serveur_js2+='            __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
              }
            */
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='\r\n';
            src_serveur_js2+='        let tt' + ref_liste_ecran + '=await this.__ig1.sql_iij( ' + ref_liste_ecran + ' , criteres_' + ref_liste_ecran + ' , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + ref_liste_ecran + '.__xst !== __xsu){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : tt' + ref_liste_ecran + '.__xme});\r\n';
            src_serveur_js2+='        }\r\n';
            if(table_reference_est_table_virtuelle.length === 2){
                /* pas dans le cas des tables virtuelles */
            }else{
                src_serveur_js2+='        if(tt' + ref_liste_ecran + '.__xst === __xsu && tt' + ref_liste_ecran + '.__xva.length === 0 && __debut > 0){\r\n';
                src_serveur_js2+='            /*\r\n';
                src_serveur_js2+='              si la liste est vide et que la page en cours est > 0 alors on essaie à partir de la page 0\r\n';
                src_serveur_js2+='            */\r\n';
                src_serveur_js2+='            __debut=0;\r\n';
                src_serveur_js2+='            __num_page=0;\r\n';
                src_serveur_js2+='            criteres_' + ref_liste_ecran + '[\'debut\']=__debut;\r\n';
                src_serveur_js2+='            tt' + ref_liste_ecran + '=await this.__ig1.sql_iij( ' + ref_liste_ecran + ' , criteres_' + ref_liste_ecran + ' , __db1 );\r\n';
                src_serveur_js2+='        }\r\n';
            }
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'__champs_sortie_pour_tri1\']=' + JSON.stringify( tab_tri_liste1 ) + ';\r\n';
            if(liste_des_methodes_serveur_normalisees_present_ou_absent['traitements_apres_liste1'] === 1){
                src_serveur_js2+='        let tapl1=await this.traitements_apres_liste1( mat , d , formulaire , tt' + ref_liste_ecran + '.__xva , __db1 );\r\n';
                src_serveur_js2+='        if(tapl1.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return tapl1;\r\n';
                src_serveur_js2+='        }\r\n';
            }else{
                src_serveur_js2+='        /' + '* let tapl1=await this.traitements_apres_liste1( mat , d , formulaire , tt' + ref_liste_ecran + '.__xva , __db1 ); *' + '/\r\n';
            }
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'__nbMax\']=__nbMax;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'__debut\']=__debut;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'__num_page\']=__num_page;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xac=\'pm1(m1(n1(\' + this.moi + \'),f1(liste1(\' + option_de_13;\r\n';
            src_serveur_js2+='        for(let i in formulaire){\r\n';
            src_serveur_js2+='            this.__ig1.donnees_retournees[__xac]+=this.__ig1.__fnt1.critere_liste( formulaire , i );\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xac+=\'))))\';\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'liste1\']=tt' + ref_liste_ecran + ';\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
        }
        let numero_requete_souche_sur_la_table_mere='';
        if(est_une_grandeur === 1){
            let nom_de_la_table_mere='';
            /*
              for(let i in liste_des_champs_condition_liste_ecran){
              let el=liste_des_champs_condition_liste_ecran[i];
            */
            for(let i in liste_des_champs_condition_select){
                let el=liste_des_champs_condition_select[i];
                if(el.champ_dans_la_base.hasOwnProperty( 'table_mere' ) && el.champ_dans_la_base.table_mere !== ''){
                    nom_de_la_table_mere=el.champ_dans_la_base.table_mere;
                    break;
                }
            }
            if(nom_de_la_table_mere === ''){
                return({"__xst" : __xer ,"__xme" : 'la table mère n\' pas été trouvée pour une requete liste d\'une grandeur' + this.__ig1.nl2()});
            }
            for(let i in this.__ig1.__liste_des_sql){
                let req=this.__ig1.__liste_des_sql[i];
                if(req.che_est_souche_requete === 1
                       && req.chp_table_reference_requete === nom_de_la_table_mere
                       && req.chp_type_requete === 'select'
                       && req.che_base_reference_requete === chi_id_basedd_de_reference
                ){
                    numero_requete_souche_sur_la_table_mere=i;
                    break;
                }
            }
            if(numero_requete_souche_sur_la_table_mere === ''){
                return({"__xst" : __xer ,"__xme" : 'le numéro de requete souche n\'a pas été trouvé pour une requete liste d\'une grandeur'});
            }
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async selection_des_valeurs(chi_id_parametre , T0_che_actif_grandeur){\r\n';
            if(this.chi_id_projet <= 2){
                src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
            }else{
                if(chi_id_basedd_de_reference === 1){
                    src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                }else{
                    src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                }
            }
            src_serveur_js2+='        let criteres_select_' + numero_requete_souche_sur_la_table_mere + '={"T0_chi_id_parametre" : chi_id_parametre};\r\n';
            src_serveur_js2+='        let tt' + numero_requete_souche_sur_la_table_mere + '=await this.__ig1.sql_iij(\r\n';
            src_serveur_js2+='         ' + numero_requete_souche_sur_la_table_mere + ' , criteres_select_' + numero_requete_souche_sur_la_table_mere + ' , __db1 );\r\n';
            src_serveur_js2+='        if(tt' + numero_requete_souche_sur_la_table_mere + '.__xst !== __xsu || tt' + numero_requete_souche_sur_la_table_mere + '.__xva.length !== 1){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : aucune modification effectuée [' + numero_requete_souche_sur_la_table_mere + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        let liste_des_tris=\'\';\r\n';
            src_serveur_js2+='        let tab=tt' + numero_requete_souche_sur_la_table_mere + '.__xva[0][\'T0_cht_ordre_parametre\'].split( \',\' );\r\n';
            src_serveur_js2+='        if(tab.length === 0){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'pas de tri trouvé [' + numero_requete_souche_sur_la_table_mere + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        for(let i in tab){\r\n';
            src_serveur_js2+='            liste_des_tris+=\'    WHEN \' + tab[i] + \' THEN \' + i + \'\\r\\n\';\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        let criteres_' + ref_select + '={"T0_chx_parametre_grandeur" : chi_id_parametre, "T0_che_actif_grandeur" :\'0,1\'};\r\n';
            src_serveur_js2+='        criteres_' + ref_select + '[\'liste_des_tris\']=\'CASE `T0`.`chi_id_grandeur`\\r\\n\' + liste_des_tris + \'    ELSE 999999\\r\\n    END\';\r\n';
            src_serveur_js2+='        let tt' + ref_select + '=await this.__ig1.sql_iij(\r\n';
            src_serveur_js2+='         ' + ref_select + ' , criteres_' + ref_select + ' , __db1 );\r\n';
            /* src_serveur_js2+='        return tt' + ref_select + ';\r\n'; */
            src_serveur_js2+='        return({"__xst" : tt' + ref_select + '.__xst ,"les_elements" : tt' + ref_select + '.__xva ,"chi_id_basedd" : ' + chi_id_basedd_de_reference + '});\r\n';
            src_serveur_js2+='    }\r\n';
            src_serveur_js2+='\r\n';
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async obtenir_les_grandeurs_pour_sous_liste2( mat , d ){\r\n';
            src_serveur_js2+='        /*\r\n';
            src_serveur_js2+='           utilisé pour sélectionner une valeur éventuellement inactive dans un écran de sous_liste2\r\n';
            src_serveur_js2+='        */\r\n';
            src_serveur_js2+='        let id_zone=\'\';\r\n';
            src_serveur_js2+='        let chi_id_parametre=0;\r\n';
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'chi_id_parametre\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                chi_id_parametre=parseInt( mat[i + 1][1] , 10 );\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'id_zone\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                id_zone=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        if(!(chi_id_parametre > 0 && id_zone !== \'\')){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \' [\' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        /*\r\n';
            src_serveur_js2+='           T0_che_actif_grandeur=\'0,1\'\r\n';
            src_serveur_js2+='        */\r\n';
            src_serveur_js2+='        let les_valeurs=await this.selection_des_valeurs( chi_id_parametre , \'0,1\' );\r\n';
            src_serveur_js2+='        if(les_valeurs.__xst !== __xsu){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : aucune modification effectuée [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'liste_des_grandeurs\']=les_valeurs.les_elements;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'chi_id_basedd\']=les_valeurs.chi_id_basedd;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'chi_id_parametre\']=chi_id_parametre;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'id_zone\']=id_zone;\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    async obtenir_les_grandeurs_pour_filtre_liste2( mat , d ){\r\n';
            src_serveur_js2+='        let id_zone=\'\';\r\n';
            src_serveur_js2+='        let origine_de_l_appel_liste=\'\';\r\n';
            src_serveur_js2+='        let chi_id_parametre=0;\r\n';
            src_serveur_js2+='        let champ_texte_associé=\'\';\r\n';
            src_serveur_js2+='        let champ_libelle_associé=\'\';\r\n';
            src_serveur_js2+='        let cle_session=\'\';\r\n';
            src_serveur_js2+='        let __sous_titre_a_afficher=\'\';\r\n';
            src_serveur_js2+='        /* this.__ig1.ma_trace1("mat=",mat); */\r\n';
            src_serveur_js2+='        const l01=mat.length;\r\n';
            src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_serveur_js2+='            if(mat[i][1] === \'chi_id_parametre\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                chi_id_parametre=parseInt( mat[i + 1][1] , 10 );\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'id_zone\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                id_zone=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'origine_de_l_appel_liste\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                origine_de_l_appel_liste=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'champ_texte_associé\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                champ_texte_associé=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'champ_libelle_associé\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                champ_libelle_associé=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'cle_session\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                cle_session=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }else if(mat[i][1] === \'__sous_titre_a_afficher\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
            src_serveur_js2+='                __sous_titre_a_afficher=mat[i + 1][1];\r\n';
            src_serveur_js2+='            }\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        if(!(chi_id_parametre > 0 && id_zone !== \'\')){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \' [\' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        /*\r\n';
            src_serveur_js2+='          T0_che_actif_grandeur=\'0,1\'\r\n';
            src_serveur_js2+='        */\r\n';
            src_serveur_js2+='        let les_valeurs=await this.selection_des_valeurs( chi_id_parametre , \'0,1\' );\r\n';
            src_serveur_js2+='        if(les_valeurs.__xst !== __xsu){\r\n';
            src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : aucune modification effectuée [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
            src_serveur_js2+='        }\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'liste_des_grandeurs\']=les_valeurs.les_elements;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'chi_id_basedd\']=les_valeurs.chi_id_basedd;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'chi_id_parametre\']=chi_id_parametre;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'id_zone\']=id_zone;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'origine_de_l_appel_liste\']=origine_de_l_appel_liste;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'champ_texte_associé\']=champ_texte_associé;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'champ_libelle_associé\']=champ_libelle_associé;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'cle_session\']=cle_session;\r\n';
            src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'__sous_titre_a_afficher\']=__sous_titre_a_afficher;\r\n';
            src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
            src_serveur_js2+='    }\r\n';
        }
        if(pour_sous_liste_uniquement === 1){
            if(est_une_grandeur === 0){
                extrait_trouve=-1;
                for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                    if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'ajoute_criteres_sous_liste2'){
                        extrait_trouve=i;
                        break;
                    }
                }
                if(extrait_trouve >= 0){
                    src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
                }else{
                    src_serveur_js2+='    /*\r\n';
                    src_serveur_js2+='      =============================================================================================================\r\n';
                    src_serveur_js2+='    */\r\n';
                    src_serveur_js2+='    ajoute_criteres_sous_liste2(criteres_xxxx){\r\n';
                    src_serveur_js2+='        /* voir exemple dans groupes2_s.js */\r\n';
                    src_serveur_js2+='    }\r\n';
                    src_serveur_js2+='\r\n';
                }
            }
            if(est_une_grandeur === 1){
                src_serveur_js2+='    /*\r\n';
                src_serveur_js2+='      =============================================================================================================\r\n';
                src_serveur_js2+='    */\r\n';
                src_serveur_js2+='    async sous_liste2( mat , d ){\r\n';
                src_serveur_js2+='        /*\r\n';
                src_serveur_js2+='          utilisé pour sélectionner une valeur active dans un écran de création ou de modification\r\n';
                src_serveur_js2+='        */\r\n';
                src_serveur_js2+='        let chi_id_parametre=0;\r\n';
                src_serveur_js2+='        let l01=mat.length;\r\n';
                src_serveur_js2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
                src_serveur_js2+='            if(mat[i][1] === \'chi_id_parametre\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                src_serveur_js2+='                chi_id_parametre=parseInt( mat[i + 1][1] , 10 );\r\n';
                src_serveur_js2+='            }else if(mat[i][1] === \'__num_page\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                src_serveur_js2+='                __num_page=parseInt( mat[i + 1][1] , 10 );\r\n';
                src_serveur_js2+='            }\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        /*\r\n';
                src_serveur_js2+='           attention, ici on ne prend que les actifs T0_che_actif_grandeur = \'1\'\r\n';
                src_serveur_js2+='        */\r\n';
                src_serveur_js2+='        let les_valeurs=await this.selection_des_valeurs( chi_id_parametre , \'0,1\' );\r\n';
                src_serveur_js2+='        if(les_valeurs.__xst !== __xsu){\r\n';
                src_serveur_js2+='            return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : aucune modification effectuée [' + ref_select + ' \' + this.__ig1.nl2() + \']\'});\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'sous_liste2\']=les_valeurs.les_elements;\r\n';
                src_serveur_js2+='        this.__ig1.donnees_retournees.__xva[\'chi_id_basedd\']=les_valeurs.chi_id_basedd;\r\n';
                src_serveur_js2+='        return({"__xst" : __xsu});\r\n';
                src_serveur_js2+='    }\r\n';
            }else{
                extrait_trouve=-1;
                for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                    if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'sous_liste2'){
                        extrait_trouve=i;
                        break;
                    }
                }
                if(extrait_trouve >= 0){
                    src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
                }else{
                    src_serveur_js2+='    /*\r\n';
                    src_serveur_js2+='      =============================================================================================================\r\n';
                    src_serveur_js2+='    */\r\n';
                    src_serveur_js2+='    async sous_liste2( mat , d ){\r\n';
                    src_serveur_js2+='        let contexte=\'\'\r\n';
                    src_serveur_js2+='        let nom_de_variable=0;\r\n';
                    src_serveur_js2+='        let l01=mat.length;\r\n';
                    src_serveur_js2+='        for(let i=d+1 ; i < l01 ; i=mat[i][12]){\r\n';
                    src_serveur_js2+='            if(mat[i][1]===\'methode_sur_click2\' && mat[i][2]===\'f\'){\r\n';
                    src_serveur_js2+='                for(let j=i+1 ; j < l01 ; j=mat[j][12]){\r\n';
                    src_serveur_js2+='                    if(mat[j][1]===\'f1\' && mat[j][2]===\'f\'){\r\n';
                    src_serveur_js2+='                        for(let k=j+1 ; k < l01 ; k=mat[k][12]){\r\n';
                    src_serveur_js2+='                            if(mat[k][1]===\'nom_du_contexte\' && mat[k][2]===\'f\'){\r\n';
                    src_serveur_js2+='                                contexte=\'nom_du_contexte\';\r\n';
                    src_serveur_js2+='                                for(let l=k+1 ; l < l01 ; l=mat[l][12]){\r\n';
                    src_serveur_js2+='                                    if(mat[l][1]===\'nom_de_variable\' && mat[l][2]===\'f\' && mat[l][8]===1 && mat[l+1][2]===\'c\'){\r\n';
                    src_serveur_js2+='                                        nom_de_variable=parseInt( mat[l+1][1] , 10 );\r\n';
                    src_serveur_js2+='                                    }\r\n';
                    src_serveur_js2+='                                }\r\n';
                    src_serveur_js2+='                            }\r\n';
                    src_serveur_js2+='                        }\r\n';
                    src_serveur_js2+='                    }\r\n';
                    src_serveur_js2+='                }\r\n';
                    src_serveur_js2+='            }\r\n';
                    src_serveur_js2+='        }\r\n';
                    if(this.chi_id_projet <= 2){
                        src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                    }else{
                        if(chi_id_basedd_de_reference === 1){
                            src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( this.__ig1.options_generales.base_cible_ou_base_un );\r\n';
                        }else{
                            src_serveur_js2+='            let __db1=await this.__ig1.ouvrir_bdd( ' + parseInt( document.getElementById( 'vv_les_bases' ).value , 10 ) + ' );\r\n';
                        }
                    }
                    src_serveur_js2+='        const __nbMax=40;\r\n';
                    src_serveur_js2+='        let __num_page=0;\r\n';
                    src_serveur_js2+='        let liste2={};\r\n';
                    src_serveur_js2+='        let criteres_xxxx={}\r\n';
                    src_serveur_js2+='        criteres_xxxx[\'quantitee\']=__nbMax;\r\n';
                    src_serveur_js2+='        this.ajoute_criteres_sous_liste2( criteres_xxxx );\r\n';
                    src_serveur_js2+='        if(this.__ig1.donnees_recues.__xva.hasOwnProperty( \'__complements_sous_liste\' )){\r\n';
                    src_serveur_js2+='            for(let i in this.__ig1.donnees_recues.__xva.__complements_sous_liste){\r\n';
                    src_serveur_js2+='                criteres_xxxx[i]=this.__ig1.donnees_recues.__xva.__complements_sous_liste[i];\r\n';
                    src_serveur_js2+='            }\r\n';
                    src_serveur_js2+='        }\r\n';
                    src_serveur_js2+='\r\n';
                    src_serveur_js2+='        if(true || contexte === \'nom_du_contexte\'){\r\n';
                    if(est_une_grandeur === 1){
                        /*
                          il faut aller chercher la requete souche sur la table mère
                          dans this.__ig1.__liste_des_sql
                        */
                        let nom_de_la_table_mere='';
                        for(let i in liste_des_champs_condition_liste_ecran){
                            let el=liste_des_champs_condition_liste_ecran[i];
                            if(el.champ_dans_la_base.hasOwnProperty( 'table_mere' ) && el.champ_dans_la_base.table_mere !== ''){
                                nom_de_la_table_mere=el.champ_dans_la_base.table_mere;
                                break;
                            }
                        }
                        if(nom_de_la_table_mere === ''){
                            return({"__xst" : __xer ,"__xme" : 'la table mère n\' pas été trouvée pour une requete liste d\'une grandeur'});
                        }
                        let numero_requete_souche_sur_la_table_mere='';
                        for(let i in this.__ig1.__liste_des_sql){
                            let req=this.__ig1.__liste_des_sql[i];
                            if(req.che_est_souche_requete === 1
                                   && req.chp_table_reference_requete === nom_de_la_table_mere
                                   && req.chp_type_requete === 'select'
                            ){
                                numero_requete_souche_sur_la_table_mere=i;
                                break;
                            }
                        }
                        if(numero_requete_souche_sur_la_table_mere === ''){
                            return({"__xst" : __xer ,"__xme" : 'le numéro de requete souche n\'a pas été trouvé pour une requete liste d\'une grandeur'});
                        }
                        src_serveur_js2+='            let chi_id_parametre=0;\r\n';
                        src_serveur_js2+='            let l01=mat.length;\r\n';
                        src_serveur_js2+='            for(let i=d+1 ; i < l01 ; i=mat[i][12]){\r\n';
                        src_serveur_js2+='                    if(mat[i][1]===\'chi_id_parametre\' && mat[i][2]===\'f\' && mat[i][8]===1 && mat[i+1][2]===\'c\'){\r\n';
                        src_serveur_js2+='                    chi_id_parametre=parseInt( mat[i+1][1] , 10 );\r\n';
                        src_serveur_js2+='                }else if(mat[i][1] === \'__num_page\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                        src_serveur_js2+='                    __num_page=parseInt( mat[i + 1][1] , 10 );\r\n';
                        src_serveur_js2+='                }\r\n';
                        src_serveur_js2+='            }\r\n';
                        src_serveur_js2+='            criteres_' + ref_liste_ecran + '[\'T0_chx_parametre_grandeur\']=chi_id_parametre;\r\n';
                        src_serveur_js2+='            criteres_' + ref_liste_ecran + '[\'__num_page\']=__num_page;\r\n';
                        src_serveur_js2+='            let criteres_select_' + numero_requete_souche_sur_la_table_mere + '={"T0_chi_id_parametre" : chi_id_parametre};\r\n';
                        src_serveur_js2+='            let tt' + numero_requete_souche_sur_la_table_mere + '=await this.__ig1.sql_iij(' + numero_requete_souche_sur_la_table_mere + ' , criteres_select_' + numero_requete_souche_sur_la_table_mere + ' , __db1 );\r\n';
                        src_serveur_js2+='            if(tt' + numero_requete_souche_sur_la_table_mere + '.__xst !== __xsu || tt' + numero_requete_souche_sur_la_table_mere + '.__xva.length !== 1){\r\n';
                        src_serveur_js2+='                return({"__xst" : __xer ,"__xme" : \'enregistrement non trouvé : aucune modification effectuée [' + numero_requete_souche_sur_la_table_mere + ' \' + this.__ig1.nl2() + \']\'});\r\n';
                        src_serveur_js2+='            }\r\n';
                        src_serveur_js2+='            let liste_des_tris=\'\';\r\n';
                        src_serveur_js2+='            let tab=tt' + numero_requete_souche_sur_la_table_mere + '.__xva[0][\'T0_cht_ordre_parametre\'].split(\',\');\r\n';
                        src_serveur_js2+='            if(tab.length===0){\r\n';
                        src_serveur_js2+='                return({"__xst" : __xer ,"__xme" : \'pas de tri trouvé [' + numero_requete_souche_sur_la_table_mere + ' \' + this.__ig1.nl2() + \']\'});\r\n';
                        src_serveur_js2+='            }\r\n';
                        src_serveur_js2+='            for( let i in tab){\r\n';
                        src_serveur_js2+='                liste_des_tris+=\'    WHEN \' + tab[i] + \' THEN \' + i + \'\\r\\n\';\r\n';
                        src_serveur_js2+='            }\r\n';
                        src_serveur_js2+='            criteres_' + ref_liste_ecran + '[\'liste_des_tris\']=\'CASE chi_id_grandeur\\r\\n\' + liste_des_tris + \'    ELSE 999999\\r\\n    END\';\r\n';
                    }
                    src_serveur_js2+='            /* on peut éventuellement ajouter des criteres ici, voir par exemple metiers1_s.js */\r\n';
                    /* ' + ref_liste_ecran + ' */
                    src_serveur_js2+='            liste2=await this.__ig1.generique_sous_liste2( mat , d , ' + ref_liste_ecran + ' , criteres_xxxx , __nbMax , __db1 );\r\n';
                    if(est_une_grandeur === 1){
                    }else{
                        src_serveur_js2+='        }\r\n';
                    }
                    src_serveur_js2+='        if(liste2.__xst === __xsu){\r\n';
                    src_serveur_js2+='            /* faire éventuellement quelque chose ici avec les éléments contenus dans this.__ig1.donnees_retournees.__xva.sous_liste2.__xva */\r\n';
                    src_serveur_js2+='            /* voir par exemple dossiers1_s.js */\r\n';
                    src_serveur_js2+='        }\r\n';
                    src_serveur_js2+='        return(liste2);\r\n';
                    src_serveur_js2+='    }\r\n';
                }
            }
        }
        /*
        */
        if(ref_select !== '' && ref_insert !== ''){
            let tab_champs_sortie=[];
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    page_creer1( mat , d , tup=null ){\r\n';
            src_client2+='        /' + '* si on veut dupliquer, tup n\'est pas nul *' + '/\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_client2+='        let __creer_et_dupliquer1=0;\r\n';
                for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                    let le_champ=liste_des_champs_insert[i];
                    if(le_champ.nom_variable_session !== ''){
                        continue;
                    }
                    let genu=le_champ.champ_dans_la_base.genre_numerique_du_champ;
                    if(genu === 14 || genu === 16 || genu === 15){
                        /* dtc, dtm, nur */
                        continue;
                    }
                    if(le_champ.champ_dans_la_base.espece_du_champ === 'VARCHAR' || le_champ.champ_dans_la_base.espece_du_champ === 'TEXT'){
                        src_client2+='        let ' + le_champ.nom_du_champ + '=\'\';\r\n';
                    }else{
                        src_client2+='        let ' + le_champ.nom_du_champ + '=0;\r\n';
                    }
                }
                src_client2+='        const l01=mat.length;\r\n';
                src_client2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
                src_client2+='            if(mat[i][1] === \'__creer_et_dupliquer1\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                src_client2+='                __creer_et_dupliquer1=parseInt( mat[i + 1][1] , 10 );\r\n';
                for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                    let le_champ=liste_des_champs_insert[i];
                    if(le_champ.nom_variable_session !== ''){
                        continue;
                    }
                    let genu=le_champ.champ_dans_la_base.genre_numerique_du_champ;
                    if(genu === 14 || genu === 16 || genu === 15){
                        /* dtc, dtm, nur */
                        continue;
                    }
                    if(le_champ.champ_dans_la_base.espece_du_champ === 'VARCHAR' || le_champ.champ_dans_la_base.espece_du_champ === 'TEXT'){
                        src_client2+='            }else if(mat[i][1] === \'' + le_champ.nom_du_champ + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                        src_client2+='                ' + le_champ.nom_du_champ + '=mat[i + 1][1];\r\n';
                    }else{
                        if(le_champ.champ_dans_la_base.espece_du_champ === 'FLOAT' || le_champ.champ_dans_la_base.espece_du_champ === 'DECIMAL'){
                            src_client2+='            }else if(mat[i][1] === \'' + le_champ.nom_du_champ + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                            src_client2+='                ' + le_champ.nom_du_champ + '=parseFloat( mat[i + 1][1] );\r\n';
                        }else{
                            src_client2+='            }else if(mat[i][1] === \'' + le_champ.nom_du_champ + '\' && mat[i][2] === \'f\' && mat[i][8] === 1 && mat[i + 1][2] === \'c\'){\r\n';
                            src_client2+='                ' + le_champ.nom_du_champ + '=parseInt( mat[i + 1][1] , 10 );\r\n';
                        }
                    }
                }
                src_client2+='            }\r\n';
                src_client2+='        }\r\n';
            }
            src_client2+='        this.__ig1.afficher_le_titre_des_zones( \'vv_ecran_creation\' , \'entree_module\' , this.DUN_DUNE_ELEMENT_GERE , null , this.moi , \'' + champ_primaire + '\' );\r\n';
            src_client2+='        let o1=\'\';\r\n';
            if(ref_insert !== ''){
                for( let i=0 ; i < liste_des_champs_insert.length ; i++ ){
                    if(liste_des_champs_insert[i].nom_variable_session !== ''){
                        continue;
                    }
                    let nom_du_champ=liste_des_champs_insert[i].nom_du_champ;
                    if(tab_champs_sortie.includes( nom_du_champ )){
                        continue;
                    }
                    let obj_champ=this.#obj_table.champs[nom_du_champ];
                    let valeur_par_defaut='';
                    if(obj_champ.valeur_par_defaut
                           && obj_champ.valeur_par_defaut !== ''
                           && obj_champ.valeur_par_defaut.toLowerCase() !== 'null'
                    ){
                        valeur_par_defaut=obj_champ.valeur_par_defaut.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' );
                    }
                    /* hugues */
                    let c_est_un_premier_champ_de_combinaison=null;
                    for(let j in champs_combinaison_insert){
                        /* champs_combinaison_update */
                        if(champs_combinaison_insert[j].combinaison[0].hasOwnProperty( 'nom_complet_du_champ' )){
                            if(champs_combinaison_insert[j].combinaison[0].nom_du_champ === nom_du_champ){
                                c_est_un_premier_champ_de_combinaison=j;
                                break;
                            }
                        }else{
                            return({
                                    "__xst" : __xer ,
                                    "__xme" : "attention, les champs de champs_combinaison_insert de la requete " + ref_liste_ecran + " sont mal définis "
                                });
                        }
                    }
                    let c_est_un_nieme_champ_de_combinaison=null;
                    for(let j in champs_combinaison_insert){
                        for( let k=1 ; k < champs_combinaison_insert[j].combinaison.length ; k++ ){
                            if(nom_du_champ === champs_combinaison_insert[j].combinaison[k].nom_du_champ){
                                c_est_un_nieme_champ_de_combinaison=k;
                            }
                        }
                    }
                    if(c_est_un_nieme_champ_de_combinaison !== null){
                        continue;
                    }
                    if(c_est_un_premier_champ_de_combinaison !== null){
                        src_client2+='        /*\r\n';
                        src_client2+='          =========== combinaison =============================================================================\r\n';
                        src_client2+='        */\r\n';
                        src_client2+='        o1+=\'<div class="yy_edition_champ2">\';\r\n';
                        for( let j=0 ; j < champs_combinaison_insert[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                            let combi=champs_combinaison_insert[c_est_un_premier_champ_de_combinaison].combinaison[j];
                            for( let k=0 ; k < liste_des_champs_update.length ; k++ ){
                                let elem=liste_des_champs_update[k];
                                if(elem.nom_du_champ === combi.nom_du_champ){
                                    tab_champs_sortie.push( elem.nom_du_champ );
                                    let obj_champ=this.#obj_table.champs[elem.nom_du_champ];
                                    if(elem.table_mere === 'tbl_grandeurs'){
                                        let nom_du_lien='';
                                        if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                                            nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                                            if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                                                nom_du_lien='grandeurs' + puiser_avec;
                                            }
                                        }else{
                                            var nom_de_la_classe_lien='';
                                            if(elem.table_mere.substr( 0 , 4 ) === 'tbl_'){
                                                nom_de_la_classe_lien=elem.table_mere.substr( 4 );
                                            }else{
                                                nom_de_la_classe_lien=elem.table_mere;
                                            }
                                            let exception_grandeur='1';
                                            if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                                                exception_grandeur='2';
                                                if(puiser_avec !== 2){
                                                    exception_grandeur=parseInt( puiser_avec , 10 );
                                                }
                                            }
                                            nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                                        }
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_grandeur1( tup , {\r\n';
                                        src_client2+='          "nom_du_champ" : "' + obj_champ.nom_du_champ + '" ,\r\n';
                                        src_client2+='          "__contexte" : \'creer1\' ,\r\n';
                                        src_client2+='          "libelle_du_champ" : \'' + obj_champ.meta.nom_bref_du_champ.replace( /"/g , '&quot;' ).replace( /\'/g , '&apos;' ) + '\' ,\r\n';
                                        src_client2+='          "nom_du_lien" : \'' + nom_du_lien + '\' ,\r\n';
                                        src_client2+='          "chi_id_basedd" : ' + chi_id_basedd_de_reference + ' ,\r\n';
                                        src_client2+='          "chi_id_parametre" : ' + obj_champ.meta.chi_id_parametre + ' ,\r\n';
                                        src_client2+='          "pouvoir_annuler" : ' + (obj_champ.non_nulle === true ? ( 'false' ) : ( 'true' )) + ' ,\r\n';
                                        if(valeur_par_defaut !== ''){
                                            src_client2+='          "valeur_par_defaut" : ' + valeur_par_defaut + '\r\n';
                                        }
                                        src_client2+='        } , this);\r\n';
                                        src_client2+='\r\n';
                                        break;
                                    }else if(obj_champ.genre_numerique_du_champ === 22){
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_date1_pour_ecran(';
                                        src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                        src_client2+=' tup ,';
                                        src_client2+=' \'creer1\' ,';
                                        src_client2+=' \'' + obj_champ.meta.nom_bref_du_champ + '\'';
                                        src_client2+=' );\r\n';
                                        break;
                                    }else if(obj_champ.genre_numerique_du_champ === 25){
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_nulle_zero_un_pour_ecran(';
                                        src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                        src_client2+=' tup ,';
                                        src_client2+=' \'creer1\' ,';
                                        src_client2+=' \'' + obj_champ.meta.nom_bref_du_champ + '\'';
                                        src_client2+=' );\r\n';
                                        break;
                                    }else if(obj_champ.genre_numerique_du_champ === 5){
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_zero_un_pour_ecran1(';
                                        src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                        src_client2+=' tup ,';
                                        src_client2+=' \'creer1\' ,';
                                        src_client2+=' \'' + obj_champ.meta.nom_bref_du_champ + '\'';
                                        src_client2+=' );\r\n';
                                        break;
                                    }else if(obj_champ.espece_du_champ.toUpperCase() === 'DECIMAL'){
                                        let lng_size=21;
                                        let lng_maxlength=21;
                                        if(obj_champ.longueur_du_champ.indexOf( ',' ) >= 0){
                                            let tabt=obj_champ.longueur_du_champ.split( ',' );
                                            /* +1 pour la virgule 4,2 indique 4 positions numériques dont 2 virgules */
                                            lng_maxlength=parseInt( tabt[0] , 10 ) + 1;
                                            if(lng_maxlength < lng_size){
                                                lng_size=lng_maxlength;
                                            }
                                        }
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_decimale1(';
                                        src_client2+=' \'' + obj_champ.nom_du_champ + '\' ,';
                                        src_client2+=' tup ,';
                                        src_client2+=' \'creer1\' ,';
                                        src_client2+=' \'' + obj_champ.meta.libelle_du_champ + '\' ,';
                                        src_client2+=' ' + lng_size + ' ,';
                                        src_client2+=' ' + lng_maxlength + '';
                                        src_client2+=' );\r\n';
                                        break;
                                    }else if(obj_champ.espece_du_champ.toUpperCase() === 'INTEGER'){
                                        let lng_size=21;
                                        let lng_maxlength=21;
                                        if(this.__ig1.est_num( obj_champ.longueur_du_champ )){
                                            lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                                            lng_size=lng_maxlength;
                                        }else{
                                            let tabt=obj_champ.longueur_du_champ.split( ',' );
                                            lng_maxlength=parseInt( tabt[0] , 10 );
                                            if(lng_maxlength < lng_size){
                                                lng_size=lng_maxlength;
                                            }
                                        }
                                        let a_transmettre={
                                            "nom_du_champ" : obj_champ.nom_du_champ ,
                                            "__contexte" : "creer1" ,
                                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                            "lng_size" : lng_size ,
                                            "lng_maxlength" : lng_maxlength
                                        };
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_entier1( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                                        break;
                                    }else if(obj_champ.espece_du_champ.toUpperCase() === 'VARCHAR'){
                                        let lng_size=8;
                                        let lng_maxlength=255;
                                        if(this.__ig1.est_num( obj_champ.longueur_du_champ )){
                                            lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                                        }else{
                                            let tabt=obj_champ.longueur_du_champ.split( ',' );
                                            lng_maxlength=parseInt( tabt[0] , 10 );
                                            if(lng_maxlength < lng_size){
                                                lng_size=lng_maxlength;
                                            }
                                        }
                                        if(lng_maxlength > 0 && lng_maxlength < lng_size){
                                            lng_size=lng_maxlength;
                                        }
                                        let a_transmettre={
                                            "nom_du_champ" : obj_champ.nom_du_champ ,
                                            "__contexte" : "modifier1" ,
                                            "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                            "lng_size" : lng_size ,
                                            "lng_maxlength" : lng_maxlength ,
                                            "non_nulle" : ( obj_champ.hasOwnProperty('non_nulle') ? obj_champ.non_nulle : false ) ,
                                        };
                                        src_client2+='        o1+=this.__ig1.__fnt1.html_de_zones_varchar1( tup , ' + JSON.stringify( a_transmettre ) + ');\r\n';
                                    }else{
                                        debugger;
                                        return({
                                                "__xst" : __xer ,
                                                "__xme" : 'seuls les champs ayant comme table mere tbl_grandeurs peuvent être utilisés dans le update (' + ref_update + ') ' + this.__ig1.nl2()
                                            });
                                    }
                                }
                            }
                        }
                        src_client2+='        o1+=\'</div>\';\r\n';
                        continue;
                    }
                    let reference_externe_base='';
                    let reference_externe_table='';
                    let reference_externe_champ='';
                    if(obj_champ.meta.hasOwnProperty( 'reference_externe_base' )){
                        des_champs_dependent_d_une_autre_table=true;
                        reference_externe_base=parseInt( obj_champ.meta.reference_externe_base , 10 );
                        reference_externe_table=obj_champ.meta.reference_externe_table;
                        reference_externe_champ=obj_champ.meta.reference_externe_champ;
                        /*
                          this.#les_bases
                        */
                    }
                    if(obj_champ.hasOwnProperty( 'table_mere' )
                           && obj_champ.hasOwnProperty( 'champ_pere' )
                           && obj_champ.table_mere !== ''
                           && obj_champ.champ_pere !== ''
                    ){
                        let nom_table_mere=this.#obj_bdd[this.#nom_de_la_table].champs[obj_champ.nom_du_champ].table_mere;
                        let nom_du_lien='';
                        if(this.#liste_des_liens_dejà_definis.hasOwnProperty( obj_champ.nom_du_champ )){
                            nom_du_lien=this.#liste_des_liens_dejà_definis[obj_champ.nom_du_champ];
                            if(nom_du_lien === 'grandeurs2' && puiser_avec !== 2){
                                nom_du_lien='grandeurs' + puiser_avec;
                            }
                        }else{
                            var nom_de_la_classe_lien='';
                            if(nom_table_mere.substr( 0 , 4 ) === 'tbl_'){
                                nom_de_la_classe_lien=nom_table_mere.substr( 4 );
                            }else{
                                nom_de_la_classe_lien=nom_table_mere;
                            }
                            let exception_grandeur='1';
                            if(obj_champ.meta.hasOwnProperty( 'chi_id_parametre' )){
                                exception_grandeur='2';
                                if(puiser_avec !== 2){
                                    exception_grandeur=parseInt( puiser_avec , 10 );
                                }
                            }
                            nom_du_lien=nom_de_la_classe_lien + exception_grandeur;
                        }
                        if(obj_champ.table_mere === 'tbl_grandeurs'){
                            let a_transmettre={
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'creer1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                "description_du_champ" : obj_champ.meta.description_du_champ ,
                                "chi_id_basedd" : chi_id_basedd_de_reference ,
                                "chi_id_parametre" : obj_champ.meta.chi_id_parametre ,
                                "bouton_vider" : !obj_champ.non_nulle ,
                                "nom_du_lien" : nom_du_lien
                            };
                            if(valeur_par_defaut !== ''){
                                a_transmettre['valeur_par_defaut']=valeur_par_defaut;
                            }
                            if(obj_champ.non_nulle === true){
                                a_transmettre['non_nulle']=true;
                            }
                            let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                            if(les_suggestions.length > 0){
                                a_transmettre['les_suggestions']=les_suggestions;
                            }
                            src_client2+='        /*\r\n';
                            src_client2+='          =====================================================================================\r\n';
                            src_client2+='        */\r\n';
                            src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_grandeurx2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                        }else{
                            let liste_des_champs_libelles=[];
                            for( let j=0 ; j < les_jointures.length ; j++ ){
                                if(les_jointures[j].alias2 === 'T0'
                                       && les_jointures[j].alias_de_la_table === les_jointures[j].alias1
                                       && obj_champ.nom_du_champ === les_jointures[j].champ2
                                ){
                                    if( typeof les_jointures[j].libelles_lien === 'string'){
                                        /*#
                                          for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                              liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                                          }
                                        */
                                        debugger;
                                        liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien );
                                    }else{
                                        if(Array.isArray( les_jointures[j].libelles_lien ) === true){
                                            for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                                liste_des_champs_libelles.push( les_jointures[j].alias1 + '_' + les_jointures[j].libelles_lien[k] );
                                            }
                                        }else{
                                            debugger;
                                        }
                                    }
                                }else if(les_jointures[j].alias1 === 'T0'
                                       && les_jointures[j].alias_de_la_table === les_jointures[j].alias2
                                       && obj_champ.nom_du_champ === les_jointures[j].champ1
                                ){
                                    for( let k=0 ; k < les_jointures[j].libelles_lien.length ; k++ ){
                                        liste_des_champs_libelles.push( les_jointures[j].alias2 + '_' + les_jointures[j].libelles_lien[k] );
                                    }
                                }
                            }
                            if(liste_des_champs_libelles.length === 0){
                                if(obj_champ.hasOwnProperty( 'champ_pere' ) && obj_champ.champ_pere !== ''){
                                    /* il faut aller chercher les libelles parents */
                                    let les_champs_de_la_table_mere=this.#obj_bdd[obj_champ.table_mere].champs;
                                    let trouve=null;
                                    for(let j in les_champs_de_la_table_mere){
                                        if(les_champs_de_la_table_mere[j].meta.hasOwnProperty( 'est_libelle_lien' )
                                               && les_champs_de_la_table_mere[j].meta.est_libelle_lien === 1
                                        ){
                                            trouve=j;
                                            break;
                                        }
                                    }
                                    if(trouve !== null){
                                        /*
                                          on a trouvé un champ lien direct dans la table mère qui joue le role de libellé
                                          il faut aller férifier que la requete select possède ce lien
                                        */
                                        for(let j in liste_des_champs_select){
                                            if(liste_des_champs_select[j].nom_du_champ === trouve && liste_des_champs_select[j].prefixe_du_champ !== 'T0'){
                                                if(trouve === 'chp_cle_grandeur'){
                                                    /*
                                                      mais si c'est un champ grandeur, il aurait du être trouvé plus haut
                                                    */
                                                }else{
                                                    liste_des_champs_libelles.push( liste_des_champs_select[j].prefixe_du_champ + '_' + trouve );
                                                }
                                            }
                                        }
                                    }else{
                                        /*
                                          pas de champ lien direct trouvé, on essaie de remonter aux n-y
                                        */
                                        for(let j in les_champs_de_la_table_mere){
                                            if(les_champs_de_la_table_mere[j].hasOwnProperty( 'champ_pere' ) && les_champs_de_la_table_mere[j].champ_pere !== ''){
                                                let les_champs_de_la_table_mere_de_la_table_mere=this.#obj_bdd[les_champs_de_la_table_mere[j].table_mere].champs;
                                                let trouve2=null;
                                                for(let k in les_champs_de_la_table_mere_de_la_table_mere){
                                                    if(les_champs_de_la_table_mere_de_la_table_mere[k].meta.hasOwnProperty( 'est_libelle_lien' )
                                                           && les_champs_de_la_table_mere_de_la_table_mere[k].meta.est_libelle_lien === 1
                                                    ){
                                                        trouve2=k;
                                                        break;
                                                    }
                                                }
                                                if(trouve2 !== null){
                                                    for(let k in liste_des_champs_select){
                                                        if(liste_des_champs_select[k].nom_du_champ === trouve2 && liste_des_champs_select[k].prefixe_du_champ !== 'T0'){
                                                            liste_des_champs_libelles.push( liste_des_champs_select[k].prefixe_du_champ + '_' + trouve2 );
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            let a_transmettre={
                                "nom_du_champ" : obj_champ.nom_du_champ ,
                                "__contexte" : 'creer1' ,
                                "libelle_du_champ" : obj_champ.meta.libelle_du_champ ,
                                "description_du_champ" : obj_champ.meta.description_du_champ ,
                                "bouton_vider" : !obj_champ.non_nulle ,
                                "nom_du_lien" : nom_du_lien ,
                                "liste_des_champs_libelles" : liste_des_champs_libelles
                            };
                            if(valeur_par_defaut !== ''){
                                a_transmettre['valeur_par_defaut']=valeur_par_defaut;
                            }
                            if(obj_champ.non_nulle === true){
                                a_transmettre['non_nulle']=true;
                            }
                            let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                            if(les_suggestions.length > 0){
                                a_transmettre['les_suggestions']=les_suggestions;
                            }
                            src_client2+='        /*\r\n';
                            src_client2+='          =====================================================================================\r\n';
                            src_client2+='        */\r\n';
                            src_client2+='        o1+=this.__ig1.__fnt1.html_edition_de_zones_autrex2( tup , ' + JSON.stringify( a_transmettre ) + ' , this );\r\n';
                        }
                    }else if(obj_champ.genre_objet_du_champ
                           && (obj_champ.genre_objet_du_champ.che_est_tsm_genre === 1
                               || obj_champ.genre_objet_du_champ.che_est_tsc_genre === 1
                               || obj_champ.genre_objet_du_champ.che_est_nur_genre === 1)
                    ){
                    }else{
                        /*
                          =====================================================================
                        */
                        if(indice_methode_page_modification1 > 0){
                            if(liste_des_fonctions_pages1['page_creer1']
                                   && liste_des_fonctions_pages1['page_creer1'].hasOwnProperty( 'ajouter__avant__' + obj_champ.nom_du_champ )
                            ){
                                src_client2+='\r\n        /' + '*\r\n    ==========\r\n      extrait page_creer insert sql_' + ref_insert + ' *' + '/\r\n' + liste_des_fonctions_pages1['page_creer1']['ajouter__avant__' + obj_champ.nom_du_champ];
                            }
                        }
                        let entete_champ='';
                        entete_champ+='        /*\r\n';
                        entete_champ+='          =====================================================================================\r\n';
                        entete_champ+='        */\r\n';
                        entete_champ+='        o1+=this.__ig1.__fnt1.____xxxx_____xxxx____( tup , {\r\n';
                        entete_champ+='            "nom_du_champ" : "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" ,\r\n';
                        entete_champ+='            "__contexte" : "creer1" ,\r\n';
                        entete_champ+='            "libelle_du_champ" : "' + obj_champ.meta.libelle_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        if(obj_champ.meta.description_du_champ){
                            entete_champ+='            "description_du_champ" : "' + obj_champ.meta.description_du_champ.replace( /"/g , '\\"' ) + '" ,';
                        }
                        if(obj_champ.cht_fonction_init){
                            let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( obj_champ.cht_fonction_init , {} );
                            if(obj1.__xst !== __xsu){
                                return({"__xsu" : __xer ,"__xme" : "erreur de convertion pour la fonction init du champ "});
                            }
                            let cht_fonction_init=obj1.__xva;
                            if(cht_fonction_init.slice( -1 ) === ';'){
                                cht_fonction_init=cht_fonction_init.substr( 0 , cht_fonction_init.length - 1 );
                            }
                            entete_champ+='            "valeur_par_defaut" : this.__ig1.__fnt1.' + cht_fonction_init + ' ,\r\n';
                        }else{
                            if(valeur_par_defaut === ''){
                            }else{
                                entete_champ+='            "valeur_par_defaut" : \'' + valeur_par_defaut.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\' ,\r\n';
                            }
                        }
                        let liens_parmis_du_genre1=[];
                        if(!(obj_champ.genre_numerique_du_champ === 25 || obj_champ.genre_numerique_du_champ === 5)){
                            if(obj_champ.genre_objet_du_champ.cht_parmis_genre && obj_champ.genre_objet_du_champ.cht_parmis_genre !== ''){
                                let obj_liens1=this.liste_des_liens_parmis1( obj_champ );
                                if(obj_liens1.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : obj_liens1.__xme});
                                }
                                liens_parmis_du_genre1=obj_liens1.__xva;
                            }
                            if(liens_parmis_du_genre1.length > 0){
                                entete_champ+='            "liens_parmis_du_genre1" : ' + JSON.stringify( liens_parmis_du_genre1 ) + ' ,\r\n';
                            }
                        }
                        let les_suggestions=this.ajoute_suggestion_du_champ( obj_champ ).les_suggestions;
                        if(les_suggestions.length > 0 && liens_parmis_du_genre1.length > 0){
                            return({
                                    "__xst" : __xer ,
                                    "__xme" : 'le champ "' + obj_champ.nom_du_champ.replace( /"/g , '\\"' ) + '" contient à la fois des "parmis" et des suggestions '
                                });
                        }
                        if(les_suggestions.length > 0){
                            entete_champ+='            "les_suggestions" : ' + JSON.stringify( les_suggestions ) + ' ,\r\n';
                        }
                        if(!(obj_champ.genre_numerique_du_champ === 5)){
                            if(obj_champ.non_nulle === true){
                                entete_champ+='            "non_nulle" : true ,\r\n';
                            }
                        }
                        entete_champ+=this.ajouter_specifites_champs_insert1( specifites_champs_insert[obj_champ.nom_du_champ] );
                        /*
                          =====================================================================
                        */
                        if(obj_champ.genre_objet_du_champ && obj_champ.genre_objet_du_champ.chp_espece_genre === 'VARCHAR'){
                            if(obj_champ.genre_objet_du_champ.chi_id_genre === 22){
                                /*
                                  si c'est une date aaaa_mm_jj
                                */
                                src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_edition_de_date2' );
                                src_client2+='        } );\r\n';
                            }else if(obj_champ.genre_objet_du_champ.chi_id_genre === 23){
                                /*
                                  si c'est une heure hh_mm_ss
                                */
                                src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_edition_de_heure2' );
                                src_client2+='        } );\r\n';
                            }else{
                                src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_edition_de_zones_text2' );
                                if(obj_champ.hasOwnProperty( 'longueur_du_champ' )){
                                    src_client2+='            "longueur_du_champ" : \'' + obj_champ.longueur_du_champ + '\' ,\r\n';
                                }
                                src_client2+='        } );\r\n';
                            }
                        }else if(obj_champ.genre_objet_du_champ && obj_champ.genre_objet_du_champ.chp_espece_genre === 'TEXT'){
                            src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_edition_de_zones_textarea2' );
                            let format_du_source=0;
                            if(obj_champ.genre_numerique_du_champ === 95
                                   || obj_champ.genre_numerique_du_champ === 96
                                   || obj_champ.genre_numerique_du_champ === 98
                            ){
                                format_du_source=2;
                            }else if(obj_champ.genre_numerique_du_champ === 97){
                                format_du_source=1;
                            }
                            let hauteur_par_defaut=3;
                            if(obj_champ.hasOwnProperty( 'longueur_du_champ' )
                                   && !this.__ig1.est_entier( obj_champ.longueur_du_champ )
                                   && obj_champ.longueur_du_champ.indexOf( '.' ) > 0
                            ){
                                let tab=obj_champ.longueur_du_champ.split( '.' );
                                if(tab.length >= 0 && this.__ig1.est_num( tab[0] )){
                                    hauteur_par_defaut=parseInt( tab[0] , 10 );
                                }
                            }else if(obj_champ.hasOwnProperty( 'longueur_du_champ' ) && this.__ig1.est_entier( obj_champ.longueur_du_champ )){
                                hauteur_par_defaut=parseInt( obj_champ.longueur_du_champ , 10 );
                            }
                            src_client2+='            "rows" : ' + hauteur_par_defaut + ' ,\r\n';
                            src_client2+='            "cols" : 50 ,\r\n';
                            if(format_du_source > 0){
                                src_client2+='            "format_du_source" : ' + format_du_source + ' ,\r\n';
                            }
                            src_client2+='        } );\r\n';
                        }else if(obj_champ.genre_objet_du_champ && obj_champ.genre_objet_du_champ.chp_espece_genre === 'INTEGER'){
                            let lng_size=21;
                            let lng_maxlength=21;
                            if(obj_champ.longueur_du_champ !== '' && obj_champ.longueur_du_champ !== undefined){
                                lng_maxlength=parseInt( obj_champ.longueur_du_champ , 10 );
                                if(lng_maxlength < lng_size){
                                    lng_size=lng_maxlength;
                                }
                            }
                            if(obj_champ.genre_numerique_du_champ === 25){
                                src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_edition_nulle_zero_un_pour_ecran2' );
                            }else if(obj_champ.genre_numerique_du_champ === 5){
                                src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_edition_zero_un2' );
                            }else{
                                src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_de_zones_entier2' );
                                src_client2+='            "lng_size" : ' + lng_size + ' ,\r\n';
                                src_client2+='            "lng_maxlength" : ' + lng_maxlength + ' ,\r\n';
                            }
                            src_client2+='        } );\r\n';
                        }else if(obj_champ.genre_objet_du_champ && obj_champ.genre_objet_du_champ.chp_espece_genre === 'DECIMAL'){
                            let decimal_peut_etre_negatif=0;
                            if(obj_champ.meta.hasOwnProperty( 'decimal_peut_etre_negatif' )
                                   && (obj_champ.meta.decimal_peut_etre_negatif === '1'
                                       || obj_champ.meta.decimal_peut_etre_negatif === 1)
                            ){
                                decimal_peut_etre_negatif=1;
                            }
                            let objl=this.calcul_des_longueurs_des_champs_decimaux( obj_champ.longueur_du_champ , decimal_peut_etre_negatif );
                            if(objl.__xst !== __xsu){
                                return({"__xst" : __xer ,"__xme" : objl.__xme});
                            }
                            /* longueur_affichage , longueur_affichage_partie_entiere , longueur_affichage_partie_decimale , dont_nombre_de_decimales */
                            src_client2+=entete_champ.replace( '____xxxx_____xxxx____' , 'html_de_zones_decimale2' );
                            src_client2+='            "nombre_de_decimales" : ' + objl.dont_nombre_de_decimales + ' ,\r\n';
                            src_client2+='            "longueur_affichage" : ' + objl.longueur_affichage + ' ,\r\n';
                            src_client2+='        } );\r\n';
                        }else{
                            /*
                              afr
                            */
                            debugger;
                        }
                    }
                }
            }
            src_client2+='        /*\r\n';
            src_client2+='          =====================================================================================================\r\n';
            src_client2+='        */\r\n';
            src_client2+='        let cmd=\'\';\r\n';
            src_client2+='        cmd+=\'liste1(\';\r\n';
            src_client2+='        for(let i in  this.tableau_des_filtres[\'liste1\']){\r\n';
            src_client2+='          if(this.filtres[\'liste1\'][i]!==\'\'){\r\n';
            src_client2+='            cmd+=i+\'(\\\'\'+this.__ig1.fi2(this.filtres[\'liste1\'][i])+\'\\\')\';\r\n';
            src_client2+='          }\r\n';
            src_client2+='        }\r\n';
            src_client2+='        cmd+=\')\';\r\n';
            src_client2+='        let obj2=this.__ig1.__rev1.rev_tm(cmd);\r\n';
            src_client2+='        let jso=JSON.stringify(obj2.__xva);\r\n';
            src_client2+='        o1+=\'      <input type="hidden" id="__mat_liste_si_ok" value="\'+this.__ig1.fi2(jso)+\'" />\';\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_client2+='        o1+=\'      <div id="vv_zone_bouton___creer_et_dupliquer1" style="text-align:center;"></div>\';\r\n';
            }
            src_client2+='        o1+=\'<div class="yy__bdp1"></div>\';\r\n';
            src_client2+='        this.__ig1.maj_inner1( \'vv_ecran_creation_zone_contenu\' , o1 );\r\n';
            if(avec_creer_et_dupliquer1 === 1){
                src_client2+='        let bouton_ajouter_et_suivant=\'\';\r\n';
                src_client2+='        bouton_ajouter_et_suivant+=\'<button class="yy_b1 yy__1" rev_clic1="\';\r\n';
                src_client2+='        bouton_ajouter_et_suivant+=\'fo1(co1(vv_ecran_creation_zone_contenu),m1(n1(bobines1),f1(verifier_creer1(__creer_et_dupliquer1(1)))))\';\r\n';
                src_client2+='        bouton_ajouter_et_suivant+=\'">ajouter et dupliquer</button>\';\r\n';
                src_client2+='        document.getElementById(\'vv_zone_bouton___creer_et_dupliquer1\').innerHTML=bouton_ajouter_et_suivant;;\r\n';
            }
            src_client2+='        this.__ig1.maj_hash(mat,0);\r\n';
            src_client2+='        this.__ig1.maj_title_htm1(\'création \'+this.DUN_DUNE_ELEMENT_GERE);\r\n';
            src_client2+='        \r\n';
            if(masquer_le_bouton_ajouter_seulement === 1){
                src_client2+='        document.getElementById( \'vv_ajouter_un_element_\' + this.moi ).style.visibility=\'hidden\';\r\n';
            }
            if(masquer_le_bouton_ajouter_et_retour === 1){
                src_client2+='        document.getElementById( \'vv_ajouter_un_element_et_retour_a_la_ligne_\' + this.moi ).style.visibility=\'hidden\';\r\n';
            }
            src_client2+='        this.__ig1.repositionner_les_boutons_action( \'vv_ecran_creation_zone_boutons\' );\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
        }
        /*
          
          
          
        */
        if(false && pour_sous_liste_uniquement === 0){
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    filtre1( mat , d , le_colis1=null ){\r\n';
            src_client2+='        let a=document.getElementById( \'vv_ecran_liste_zone_contenu\' );\r\n';
            src_client2+='        if(a === null){\r\n';
            src_client2+='            return(this.liste1( mat , d , le_colis1 ));\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let tt=this.zones_liste1( le_colis1 );\r\n';
            src_client2+='        this.__ig1.maj_htm2( \'vv_ecran_liste_zone_contenu\' , o1 );\r\n';
            src_client2+='        this.vv_ecran_liste_zones_navigation1( le_colis1 , this.vv_ecran_liste_boutons_avant );\r\n';
            src_client2+='        \r\n';
            src_client2+='        let lst=document.getElementById( \'vv_filtre1\' ).querySelectorAll( "input" );\r\n';
            src_client2+='        this.filtres={};\r\n';
            src_client2+='        for( let i=0 ; i < lst.length ; i++ ){\r\n';
            src_client2+='            if(lst[i].id){\r\n';
            src_client2+='                this.filtres[lst[i].id]=lst[i].value;\r\n';
            src_client2+='            }\r\n';
            src_client2+='        }\r\n';
            src_client2+='        let aa=sessionStorage.getItem( this.__ig1.cle_lst0 + \'_\' + this.moi );\r\n';
            src_client2+='        if(aa === null){\r\n';
            src_client2+='            sessionStorage.setItem( this.__ig1.cle_lst0 + \'_\' +this.moi , JSON.stringify( {"filtres" : this.filtres} ) );\r\n';
            src_client2+='        }else{\r\n';
            src_client2+='            let jso=JSON.parse( aa );\r\n';
            src_client2+='            jso[\'filtres\']=this.filtres;\r\n';
            src_client2+='            sessionStorage.setItem( this.__ig1.cle_lst0 + \'_\' +this.moi , JSON.stringify( jso ) );\r\n';
            src_client2+='        }\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
        }
        if(pour_sous_liste_uniquement === 0){
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    raz_champ_filtre_grandeurs0( mat , d ){\r\n';
            src_client2+='        let l01=mat.length;\r\n';
            src_client2+='        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){\r\n';
            src_client2+='            this.filtres[\'liste1\'][mat[i][1]]=\'\';\r\n';
            src_client2+='        }\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    zones_filtres1( mat , d , le_colis1 ){\r\n';
            src_client2+='        this.__ig1.__fnt1.zones_filtres0(mat , d , le_colis1 , this , ' + (table_reference_est_table_virtuelle.length === 2 ? ( 'true' ) : ( 'false' )) + ' , \'grandeurs' + puiser_avec + '\' , this.__champs_sortie_pour_tri1 );\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    aller_a_la_page( mat , d , ref_zone=null , num_page=null , est_table_virtuelle=false , de_13=\'\' ){\r\n';
            src_client2+='        return this.__ig1.aller_a_la_page( mat , d , this.moi , \'liste1\' , this.filtres , ref_zone , num_page , est_table_virtuelle, de_13 );\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    supprimer1(mat , d , le_colis1 ){\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
            src_client2+='    /*\r\n';
            src_client2+='      =============================================================================================================\r\n';
            src_client2+='    */\r\n';
            src_client2+='    creer1(mat , d , le_colis1 ){\r\n';
            src_client2+='        /* redirection vers modification */\r\n';
            src_client2+='        if(le_colis1 && le_colis1.__xva.hasOwnProperty(\'page_modification1\')){\r\n';
            src_client2+='            this.page_modification1(mat,d,le_colis1);\r\n';
            src_client2+='        }\r\n';
            src_client2+='        return({"__xst" : __xsu});\r\n';
            src_client2+='    }\r\n';
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
                if(tableau_des_extraits_client[i].nom_methode_client === 'liste1'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
            }else{
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    liste1( mat , d , le_colis1=null ){\r\n';
                src_client2+='        if(le_colis1 === null || !le_colis1.__xva.hasOwnProperty(\'liste1\')){\r\n';
                src_client2+='            if(le_colis1.__xva.hasOwnProperty(\'__nbEnregs\')){\r\n';
                src_client2+='            }else{\r\n';
                src_client2+='                this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : \'il manque les données pour la liste de \' + this.moi} );\r\n';
                src_client2+='                this.__ig1.affiche_les_messages();\r\n';
                src_client2+='                return({"__xst" : __xsu});\r\n';
                src_client2+='            }\r\n';
                src_client2+='        }\r\n';
                src_client2+='        let o1=\'\';\r\n';
                src_client2+='        let initialisation_fait=false;\r\n';
                src_client2+='        let a=document.getElementById( \'vv_titre_de_la_page\' );\r\n';
                src_client2+='        if(a===null){\r\n';
                src_client2+='            this.__ig1.initialisation_des_zones( this.moi , \'' + champ_primaire + '\' );\r\n';
                src_client2+='            initialisation_fait=true;\r\n';
                src_client2+='        }\r\n';
                src_client2+='        a=document.getElementById( \'vv_titre_de_la_page\' );\r\n';
                src_client2+='        if(a.innerHTML === this.LISTE_DES_ELEMENTS_GERES && a.getAttribute(\'data-contexte\') === this.moi){\r\n';
                src_client2+='        }else{\r\n';
                src_client2+='            if(initialisation_fait===false){\r\n';
                src_client2+='               this.__ig1.initialisation_des_zones( this.moi , \'' + champ_primaire + '\' );\r\n';
                src_client2+='               a=document.getElementById( \'vv_titre_de_la_page\' );\r\n';
                src_client2+='            }\r\n';
                src_client2+='            this.__ig1.maj_htm1( a , this.LISTE_DES_ELEMENTS_GERES );\r\n';
                src_client2+='            this.__ig1.afficher_les_zones( \'vv_ecran_liste\' );\r\n';
                src_client2+='        }\r\n';
                src_client2+='        this.zones_filtres1( mat , d , le_colis1  );\r\n';
                if(table_reference_est_table_virtuelle.length === 2){
                    src_client2+='        if(le_colis1.__xva.hasOwnProperty( \'__nbEnregs\' )\r\n';
                    src_client2+='               && !le_colis1.__xva.hasOwnProperty( \'liste1\' )\r\n';
                    src_client2+='        ){\r\n';
                    src_client2+='            document.getElementById( \'vv_ecran_liste_zone_contenu\' ).innerHTML=this.__ig1.la_liste_est_vide( le_colis1.__xva.__nbEnregs );\r\n';
                    src_client2+='        }else{\r\n';
                    src_client2+='            this.__ig1.vv_ecran_liste_zones_navigation1( le_colis1 , this.vv_ecran_liste_boutons_avant , \'liste1\' );\r\n';
                    src_client2+='            this.__ig1.maj_htm2( \'vv_ecran_liste_zone_contenu\' , this.zones_liste1( le_colis1 ) );\r\n';
                    src_client2+='        }\r\n';
                }else{
                    src_client2+='        this.__ig1.vv_ecran_liste_zones_navigation1( le_colis1 , this.vv_ecran_liste_boutons_avant , \'liste1\' );\r\n';
                    src_client2+='        this.__ig1.maj_htm2( \'vv_ecran_liste_zone_contenu\' , this.zones_liste1( le_colis1 ) );\r\n';
                }
                src_client2+='        \r\n';
                src_client2+='        this.__ig1.maj_hash(mat,0);\r\n';
                src_client2+='        this.__ig1.maj_title_htm1(this.LISTE_DES_ELEMENTS_GERES);\r\n';
                src_client2+='        return({"__xst" : __xsu});\r\n';
                src_client2+='    }\r\n';
            }
            /*
            */
        }
        src_client2+='    /*\r\n';
        src_client2+='      =============================================================================================================\r\n';
        src_client2+='    */\r\n';
        src_client2+='    entree_module( mat , d ){\r\n';
        src_client2+='        this.__ig1.recupere_liste_initiale(mat , d , this);\r\n';
        src_client2+='        return({"__xst" : __xsu});\r\n';
        src_client2+='    }\r\n';
        /*
        */
        if(des_champs_dependent_d_une_autre_table === true){
            if(pour_sous_liste_uniquement === 0 || est_une_grandeur === 1){
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='      ===================== utilisé pour afficher une sous liste dans une page modifier ou creer ==================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    sous_liste2( mat , d , le_colis1 ){\r\n';
                if(pour_sous_liste_uniquement === 1 && est_une_grandeur === 1){
                    src_client2+='        return( this.__ig1.generique_sous_liste_grandeur_pour_insertion( mat , d , le_colis1 , this.moi ));\r\n';
                }else{
                    src_client2+='        return( this.__ig1.generique_sous_liste2( mat , d , le_colis1 , this.moi ));\r\n';
                }
                src_client2+='    }\r\n';
            }
        }
        /*
        */
        if(des_champs_sont_references_dans_une_autre_table === true){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
                if(tableau_des_extraits_client[i].nom_methode_client === 'zones_sous_liste2'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(est_une_grandeur === 1 && pour_sous_liste_uniquement === 1){
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    zones_sous_liste2( mat , d , le_colis1 ){\r\n';
                src_client2+='        return(this.__ig1.__fnt1.generique_liste_des_grandeurs_pour_selection_unique( mat , d , le_colis1 , this ));\r\n';
                src_client2+='    }\r\n';
            }else if(extrait_trouve >= 0){
                src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
            }else{
                if(pour_sous_liste_uniquement === 1){
                    src_client2+='    /*\r\n';
                    src_client2+='      =============================================================================================================\r\n';
                    src_client2+='    */\r\n';
                    src_client2+='    zones_sous_liste2( mat , d , le_colis1 ){\r\n';
                    src_client2+='        let o1=\'\';\r\n';
                    if(est_une_grandeur === 1 && pour_sous_liste_uniquement === 1){
                        src_client2+='        let __sous_titre_a_afficher=le_colis1.__xva.criteres2.__sous_titre_a_afficher??\'\';\r\n';
                        src_client2+='        let obj2=this.__ig1.construire_les_zones_filtres2( mat , d , le_colis1 , this , __sous_titre_a_afficher );\r\n';
                    }else{
                        src_client2+='        let obj2=this.__ig1.construire_les_zones_filtres2( mat , d , le_colis1 , this , \'grandeurs' + puiser_avec + '\' );\r\n';
                    }
                    src_client2+='        o1+=obj2.html2;\r\n';
                    src_client2+='        if(le_colis1 !== null && le_colis1.__xva.hasOwnProperty(\'sous_liste2\')){\r\n';
                    src_client2+='            let la_methode=\'\'\r\n';
                    src_client2+='            let contient_une_methode=false;\r\n';
                    src_client2+='            if(le_colis1.__xva.hasOwnProperty(\'methode_sur_click2\') && le_colis1.__xva.methode_sur_click2.trim() !== \'\'){\r\n';
                    src_client2+='                let methode_sur_click2=le_colis1.__xva.methode_sur_click2.trim();\r\n';
                    src_client2+='                methode_sur_click2=\'m1(\'+methode_sur_click2.substr(methode_sur_click2 , methode_sur_click2.length-2);\r\n';
                    src_client2+='                la_methode=\'\'+methode_sur_click2;\r\n';
                    src_client2+='                contient_une_methode=true;\r\n';
                    src_client2+='            }else{\r\n';
                    src_client2+='                la_methode=\'m1(n1(__ig1),f1(choisir_dans_sous_fenetre2(\';\r\n';
                    src_client2+='            }\r\n';
                    src_client2+='            let lst=\'\';\r\n';
                    src_client2+='            for(let i in le_colis1.__xva.sous_liste2.__xva){\r\n';
                    src_client2+='                let tup=le_colis1.__xva.sous_liste2.__xva[i];\r\n';
                    src_client2+='                lst+=\'<tr>\';\r\n';
                    src_client2+='                lst+=\'<td style="text-wrap-mode: nowrap;">\';\r\n';
                    src_client2+='                let parametres=\'\';\r\n';
                    src_client2+='                parametres+=la_methode;\r\n';
                    src_client2+='                parametres+=\' nom_champ_dans_parent2(\' + obj2.nom_champ_dans_parent2 + \')\';\r\n';
                    src_client2+='                parametres+=\' nom_libelle_dans_parent2(\' + obj2.nom_libelle_dans_parent2 + \')\';\r\n';
                    src_client2+='                parametres+=\' id2(\' + tup.T0_' + champ_primaire + ' + \')\';\r\n';
                    src_client2+='                let libelle2=\'\';\r\n';
                    src_client2+='                libelle2+=\'(\' + tup.T0_' + champ_primaire + ' + \') \';\r\n';
                    /*
                      liste des champs est_libelle_lien de la table
                    */
                    let libelle_trouve=false;
                    for(let i in this.#obj_table.champs){
                        if(this.#obj_table.champs[i].meta.est_libelle_lien === 1){
                            src_client2+='                libelle2+=tup.T0_' + i + ' ? ( \' , \' + this.__ig1.fi2( tup.T0_' + i + ' ) ) : ( \'\' );\r\n';
                            libelle_trouve=true;
                        }
                    }
                    if(libelle_trouve === false){
                        let les_champs_de_la_table_mere=this.#obj_bdd[this.#nom_de_la_table].champs;
                        let trouve=null;
                        for(let j in les_champs_de_la_table_mere){
                            if(les_champs_de_la_table_mere[j].meta.hasOwnProperty( 'est_libelle_lien' )
                                   && les_champs_de_la_table_mere[j].meta.est_libelle_lien === 1
                            ){
                                trouve=j;
                                break;
                            }
                        }
                        if(trouve !== null){
                            /*
                              on a trouvé un champ lien direct dans la table mère qui joue le role de libellé
                              il faut aller férifier que la requete select possède ce lien
                            */
                            for(let j in liste_des_champs_liste_ecran){
                                if(liste_des_champs_liste_ecran[j].nom_du_champ === trouve && liste_des_champs_liste_ecran[j].prefixe_du_champ !== 'T0'){
                                    src_client2+='        libelle2+=\'       / \' + this.__ig1.fi2( tup.' + liste_des_champs_liste_ecran[j].prefixe_du_champ + '_' + trouve + ' ) ;\r\n';
                                }
                            }
                        }else{
                            /*
                              on essaie de trouver un champ varchar dans la table mère et on prend le premier
                              Ce champ ne doit pas être un timestamp ( 14 ou 16 )
                            */
                            let position=9999;
                            let le_champ_trouve=null;
                            for(let k in les_champs_de_la_table_mere){
                                let le_champ=les_champs_de_la_table_mere[k];
                                if(le_champ.espece_du_champ.toUpperCase() === 'VARCHAR'
                                       && !(le_champ.genre_numerique_du_champ === 16
                                               || le_champ.genre_numerique_du_champ === 14)
                                ){
                                    debugger;
                                    if(le_champ.position_du_champ_dans_la_table < position && le_champ.non_nulle === true){
                                        le_champ_trouve=le_champ;
                                        position=le_champ.position_du_champ_dans_la_table;
                                    }
                                }
                            }
                            if(le_champ_trouve !== null){
                                let tt='%cAttention, pour le sous_liste2, la table ne contient pas d\'entete_distant_du_champ en conséquence le champ "' + le_champ_trouve.nom_du_champ + '" a été sélectionné.';
                                console.log( tt , 'background:red;color:yellow;' );
                                src_client2+='        libelle2+=\'       / \' + this.__ig1.fi2( tup.T0_' + le_champ_trouve.nom_du_champ + ' ) ;\r\n';
                            }else{
                                /*
                                  pas de champ lien direct trouvé, on essaie de remonter aux n-y
                                */
                                for(let j in les_champs_de_la_table_mere){
                                    if(les_champs_de_la_table_mere[j].hasOwnProperty( 'champ_pere' ) && les_champs_de_la_table_mere[j].champ_pere !== ''){
                                        let les_champs_de_la_table_mere_de_la_table_mere=this.#obj_bdd[les_champs_de_la_table_mere[j].table_mere].champs;
                                        for(let k in les_champs_de_la_table_mere_de_la_table_mere){
                                            if(les_champs_de_la_table_mere_de_la_table_mere[k].meta.hasOwnProperty( 'est_libelle_lien' )
                                                   && les_champs_de_la_table_mere_de_la_table_mere[k].meta.est_libelle_lien === 1
                                            ){
                                                for(let l in liste_des_champs_liste_ecran){
                                                    if(liste_des_champs_liste_ecran[l].nom_du_champ === k && liste_des_champs_liste_ecran[l].préfixe_du_champ !== 'T0'){
                                                        src_client2+='        libelle2+=\'       / \' + this.__ig1.fi2( tup.' + liste_des_champs_liste_ecran[l].préfixe_du_champ + '_' + k + ' ) ;\r\n';
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    /*
                    */
                    src_client2+='                parametres+=\' libelle2(\\\'\' + this.__ig1.fi1( libelle2 ).replace(/\\\\/g,\'\\\\\\\\\').replace(/\\\'/g,\'\\\\\\\'\') + \'\\\')\';\r\n';
                    src_client2+='                parametres+= \')))\';\r\n';
                    src_client2+='                lst += \'  <button class="yy_b1 yy__2" rev_clic1="\' + parametres + \'">=&gt;</button>\';\r\n';
                    src_client2+='                lst+=\'</td>\';\r\n';
                    /*
                      il peut y avoir plusieurs critères de sélection d'un champ ( exemple priorite = et priorite < )
                      dans ce cas, il faut ne mettre en sortie le champ qu'une seule fois
                    */
                    var tab_champs_sortie=[];
                    for(let i in liste_des_champs_liste_ecran){
                        let el=liste_des_champs_liste_ecran[i];
                        let cle=el.préfixe_du_champ + '_' + el.nom_du_champ;
                        let chp_ds_lb=el.champ_dans_la_base;
                        let c_est_un_premier_champ_de_combinaison=null;
                        for(let j in champs_combinaison_liste){
                            if(champs_combinaison_liste[j].combinaison[0].hasOwnProperty( 'nom_complet_du_champ' )){
                                if(champs_combinaison_liste[j].combinaison[0].nom_complet_du_champ === cle){
                                    c_est_un_premier_champ_de_combinaison=j;
                                    break;
                                }
                            }else{
                                return({
                                        "__xst" : __xer ,
                                        "__xme" : "attention, les champs de champs_combinaison_liste de la requete " + ref_liste_ecran + " sont mal définis "
                                    });
                            }
                        }
                        let c_est_un_nieme_champ_de_combinaison=null;
                        for(let j in champs_combinaison_liste){
                            for( let k=1 ; k < champs_combinaison_liste[j].combinaison.length ; k++ ){
                                if(cle === champs_combinaison_liste[j].combinaison[k].nom_complet_du_champ){
                                    c_est_un_nieme_champ_de_combinaison=k;
                                }
                            }
                        }
                        if(c_est_un_nieme_champ_de_combinaison !== null){
                            continue;
                        }
                        if(tab_champs_sortie.includes( cle )){
                        }else{
                            if(chp_ds_lb === null){
                                if(el.nom_du_champ === 'chp_nom_de_connexion_utilisateur' && el.préfixe_du_champ !== 'T0'){
                                    /*
                                      dans un filtre, on peut avoir besoin d'un champ nom_de_connexion_utilisateur 
                                      par exemple : fdl_id_prestataire_missaffect
                                    */
                                    src_client2+='            /' + '*\n';
                                    src_client2+='            *' + '/\n';
                                    src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                    src_client2+='            lst+=this.__ig1.fi2( tup.' + cle + ');\r\n';
                                    src_client2+='            lst += \'</td>\';\r\n';
                                }
                                /*
                                  le champ fait référence à une table dans une autre base
                                  exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                                  que le champ commercial fait référence la table "utilisateur"
                                */
                            }else{
                                if(chp_ds_lb.genre_objet_du_champ
                                       && (chp_ds_lb.genre_objet_du_champ.che_est_tsm_genre === 1
                                           || chp_ds_lb.genre_objet_du_champ.che_est_tsc_genre === 1
                                           || chp_ds_lb.genre_objet_du_champ.che_est_nur_genre === 1)
                                ){
                                    continue;
                                }
                                tab_champs_sortie.push( cle );
                                src_client2+='';
                                src_client2+='            /' + '*\n';
                                src_client2+='            *' + '/\n';
                                if(chp_ds_lb.espece_du_champ === 'TEXT'){
                                    if(c_est_un_premier_champ_de_combinaison !== null){
                                        src_client2+='            /* combinaison */;\r\n';
                                    }
                                    src_client2+='            lst += \'<td style="max-width:24em;overflow:hidden;">\';\r\n';
                                    src_client2+='            lst+=this.__ig1.fi2( tup.' + cle + ').substr(0,200);\r\n';
                                    if(c_est_un_premier_champ_de_combinaison !== null){
                                        for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                            let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                            if(combi.nom_complet_du_champ.indexOf( 'chp_cle_grandeur' ) >= 0){
                                                src_client2+='            /* cas liste2 1.0 */\r\n';
                                                src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                            }else{
                                                src_client2+='            /* cas liste2 1.1 */\r\n';
                                                src_client2+='            lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                            }
                                        }
                                    }
                                }else if(chp_ds_lb.espece_du_champ === 'VARCHAR'){
                                    if(c_est_un_premier_champ_de_combinaison !== null){
                                        src_client2+='            /* combinaison */;\r\n';
                                        if(champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne !== ''){
                                            src_client2+='            lst += \'<td style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne + '">\';\r\n';
                                        }else{
                                            src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                        }
                                    }else{
                                        src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                    }
                                    src_client2+='            lst+=this.__ig1.fi2( tup.' + cle + ');\r\n';
                                    if(c_est_un_premier_champ_de_combinaison !== null){
                                        for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                            let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                            if(this.#obj_table.champs.hasOwnProperty( combi.nom_du_champ )
                                                   && this.#obj_table.champs[combi.nom_du_champ].table_mere === 'tbl_grandeurs'
                                            ){
                                                src_client2+='            /* cas liste2 2.0 */\r\n';
                                                src_client2+='                lst+=\'' + combi.htm_pref + '\' + this.__ig1.rendu_lst_grandeur1( ' + this.#obj_table.champs[combi.nom_du_champ].base_mere + ' , tup.' + combi.nom_complet_du_champ + ' ) + \'' + combi.htm_post + '\';\r\n';
                                            }else{
                                                if(combi.nom_complet_du_champ.indexOf( 'chp_cle_grandeur' ) >= 0){
                                                    src_client2+='                /* cas liste2 2.1 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                                }else{
                                                    src_client2+='                /* cas liste2 2.2 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ') + \'</span>' + combi.htm_post + '\';\r\n';
                                                }
                                            }
                                        }
                                    }
                                }else{
                                    if(chp_ds_lb.genre_objet_du_champ.cht_parmis_genre === '0,1'
                                           && chp_ds_lb.genre_objet_du_champ.cht_valeur_init_genre === '0'
                                           && chp_ds_lb.genre_objet_du_champ.chp_espece_genre === 'INTEGER'
                                    ){
                                        if(c_est_un_premier_champ_de_combinaison !== null){
                                            src_client2+='            /* combinaison */;\r\n';
                                        }
                                        src_client2+='                /* cas liste2 3.0 */\r\n';
                                        src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                        src_client2+='            if(tup.' + cle + '===0){\r\n';
                                        src_client2+='                lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\'+this.__ig1.les_svg.rond_rouge1+\'</div>\';\r\n';
                                        src_client2+='            }else{\r\n';
                                        src_client2+='                lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\'+this.__ig1.les_svg.rond_vert1+\'</div>\';\r\n';
                                        src_client2+='            }\r\n';
                                        /*#
                                          if('T0_che_actif_acces' === cle){
                                              debugger
                                          }
                                        */
                                        if(c_est_un_premier_champ_de_combinaison !== null){
                                            for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                                let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                                if(combi.nom_complet_du_champ.indexOf( 'chp_cle_grandeur' ) >= 0){
                                                    src_client2+='                /* cas liste2 3.1 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                                }else{
                                                    src_client2+='                /* cas liste2 3.2 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                                }
                                            }
                                        }
                                    }else{
                                        if(c_est_un_premier_champ_de_combinaison !== null){
                                            src_client2+='            /* combinaison */;\r\n';
                                            if(champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne !== ''){
                                                src_client2+='            lst += \'<td style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne + '">\';\r\n';
                                            }else{
                                                src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                            }
                                        }else{
                                            src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                        }
                                        if(chp_ds_lb.hasOwnProperty( 'table_mere' ) && chp_ds_lb.table_mere !== ''){
                                            if(chp_ds_lb.table_mere === 'tbl_grandeurs'){
                                                src_client2+='                /* cas liste2 4.0 */\r\n';
                                                src_client2+='                if(tup.' + cle + ' !== null){\r\n';
                                                src_client2+='                    lst+=this.__ig1.rendu_lst_grandeur1( ' + chi_id_basedd_de_reference + ' , tup.' + cle + ' );\r\n';
                                                src_client2+='                }\r\n';
                                            }else{
                                                src_client2+='                /* cas liste2 4.1 */\r\n';
                                                src_client2+='                lst+=\'(\' + this.__ig1.fi2( tup.' + cle + ' ) + \') \';\r\n';
                                            }
                                        }else{
                                            if(el.champ_dans_la_base.genre_numerique_du_champ === 25){
                                                src_client2+='                /* cas liste2 4.2 */\r\n';
                                                src_client2+='                if(tup.' + cle + ' === 0){\r\n';
                                                src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                                src_client2+='                }else{\r\n';
                                                src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                                src_client2+='                }\r\n';
                                            }else{
                                                src_client2+='                /* cas liste2 4.2 */\r\n';
                                                src_client2+='                lst+=this.__ig1.fi2( tup.' + cle + ' );\r\n';
                                            }
                                        }
                                        if(c_est_un_premier_champ_de_combinaison !== null){
                                            for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                                let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                                if(combi.nom_complet_du_champ.indexOf( 'chp_cle_grandeur' ) >= 0){
                                                    src_client2+='                /* cas liste2 5.0 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                                }else{
                                                    src_client2+='                /* cas liste2 5.1 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                                }
                                            }
                                        }
                                    }
                                }
                                src_client2+='            lst += \'</td>\';\r\n';
                            }
                        }
                    }
                    src_client2+='            lst+=\'</tr>\';\r\n';
                    src_client2+='            }\r\n';
                    src_client2+='            if(lst !== \'\'){\r\n';
                    src_client2+='                o1+=\'<div class="yy_conteneur_table">\';\r\n';
                    src_client2+='                o1+=\'<table>\';\r\n';
                    src_client2+='                o1+=\'<tr>\';\r\n';
                    src_client2+='                o1+=\'<th>action</th>\';\r\n';
                    tab_champs_sortie=[];
                    for(let i in liste_des_champs_liste_ecran){
                        let el=liste_des_champs_liste_ecran[i];
                        let cle_Tn=liste_des_champs_liste_ecran[i].préfixe_du_champ;
                        let cle=cle_Tn + '_' + liste_des_champs_liste_ecran[i].nom_du_champ;
                        let c_est_un_premier_champ_de_combinaison=null;
                        for(let j in champs_combinaison_liste){
                            if(champs_combinaison_liste[j].combinaison[0].nom_complet_du_champ === cle){
                                c_est_un_premier_champ_de_combinaison=j;
                                break;
                            }
                        }
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            src_client2+='                o1+=/* combinaison */\'<th>' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '</th>\';\r\n';
                            continue;
                        }
                        let c_est_un_nieme_champ_de_combinaison=null;
                        for(let j in champs_combinaison_liste){
                            for( let k=1 ; k < champs_combinaison_liste[j].combinaison.length ; k++ ){
                                if(cle === champs_combinaison_liste[j].combinaison[k].nom_complet_du_champ){
                                    c_est_un_nieme_champ_de_combinaison=k;
                                }
                            }
                        }
                        if(c_est_un_nieme_champ_de_combinaison !== null){
                            continue;
                        }
                        if(tab_champs_sortie.includes( cle )){
                        }else{
                            if(el.champ_dans_la_base === null){
                                /*
                                  le champ fait référence à une table dans une autre base
                                  exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                                  que le champ commercial fait référence la table "utilisateur"
                                */
                                if(el.nom_du_champ === 'chp_nom_de_connexion_utilisateur' && el.préfixe_du_champ !== 'T0'){
                                    src_client2+='                o1+=/* chp_nom_de_connexion_utilisateur */\'<th>nom</th>\';\r\n';
                                }
                            }else{
                                if(el.champ_dans_la_base.genre_objet_du_champ
                                       && (el.champ_dans_la_base.genre_objet_du_champ.che_est_tsm_genre === 1
                                           || el.champ_dans_la_base.genre_objet_du_champ.che_est_tsc_genre === 1
                                           || el.champ_dans_la_base.genre_objet_du_champ.che_est_nur_genre === 1)
                                ){
                                    continue;
                                }
                                tab_champs_sortie.push( cle );
                                src_client2+='                o1+=/* ' + liste_des_champs_liste_ecran[i].champ_dans_la_base.meta.nom_du_champ + ' */\'<th';
                                if(liste_des_champs_liste_ecran[i].préfixe_du_champ === 'T0'){
                                    src_client2+='>' + liste_des_champs_liste_ecran[i].champ_dans_la_base.meta.nom_bref_du_champ + '</th>\';\r\n';
                                }else{
                                    let nom_affiche=liste_des_champs_liste_ecran[i].champ_dans_la_base.meta.entete_distant_du_champ;
                                    if(table_de_reference === liste_de_tables_liste_ecran[cle_Tn].nom_de_la_table){
                                        nom_affiche+=' parent';
                                    }
                                    src_client2+='>' + nom_affiche + '</th>\';\r\n';
                                }
                            }
                        }
                    }
                    src_client2+='                o1+=\'</tr>\';\r\n';
                    src_client2+='                o1+=lst;\r\n';
                    src_client2+='                o1+=\'</table>\';\r\n';
                    src_client2+='                o1+=\'</div>\';\r\n';
                    src_client2+='            }else{\r\n';
                    src_client2+='                o1+=this.__ig1.la_liste_est_vide();\r\n';
                    src_client2+='            }\r\n';
                    src_client2+='        }\r\n';
                    if(est_une_grandeur === 1 && pour_sous_liste_uniquement === 1){
                        src_client2+='        this.__ig1.initialisation_filtre_sous_fenetre2( \'sous_liste2\' , o1 , this.DUN_DUNE_ELEMENT_GERE , __sous_titre_a_afficher );\r\n';
                    }else{
                        src_client2+='        this.__ig1.initialisation_filtre_sous_fenetre2( \'sous_liste2\' , o1 , this.DUN_DUNE_ELEMENT_GERE );\r\n';
                    }
                    src_client2+='        return({"__xst" : __xsu});\r\n';
                    src_client2+='    }\r\n';
                }
            }
        }
        extrait_trouve=-1;
        for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
            if(tableau_des_extraits_client[i].nom_methode_client === 'liste_des_boutons_action1'){
                extrait_trouve=i;
                break;
            }
        }
        if(extrait_trouve >= 0){
            src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
        }else{
            if(pour_sous_liste_uniquement === 0){
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    liste_des_boutons_action1( tup , le_colis1 ){\r\n';
                src_client2+='        let lst=\'\';\r\n';
                src_client2+='        lst+=\'<div class="yy_act1">\';\r\n';
                let fonction_npsiu_trouvee=false;
                if(this.#obj_table.meta.hasOwnProperty( 'fonctions_spéciales1' ) && this.#obj_table.meta.fonctions_spéciales1 !== ''){
                    let obj1=this.__ig1.__rev1.rev_tm( this.#obj_table.meta.fonctions_spéciales1 );
                    if(obj1.__xst === __xsu){
                        for( let i=1 ; i < obj1.__xva.length ; i=obj1.__xva[i][12] ){
                            if(obj1.__xva[i][1] === 'ne_pas_supprimer_id_un' && obj1.__xva[i][2] === 'f' && obj1.__xva[i][8] > 0){
                                let liste_des_valeurs_a_de_pas_supprimer='';
                                for( let j=i + 1 ; j < obj1.__xva.length ; j=obj1.__xva[j][12] ){
                                    if(obj1.__xva[j][2] === 'c' && this.__ig1.est_num( obj1.__xva[j][1] )){
                                        liste_des_valeurs_a_de_pas_supprimer+=',' + parseInt( obj1.__xva[j][1] , 10 );
                                    }
                                }
                                if(liste_des_valeurs_a_de_pas_supprimer !== ''){
                                    fonction_npsiu_trouvee=true;
                                    liste_des_valeurs_a_de_pas_supprimer=liste_des_valeurs_a_de_pas_supprimer.substr( 1 );
                                    src_client2+='        /* fonctions_spéciales1(ne_pas_supprimer_id_un(...)) */\r\n';
                                    src_client2+='        if([/' + '* tbel *' + '/' + liste_des_valeurs_a_de_pas_supprimer + '].includes(tup.T0_' + champ_primaire + ')){\r\n';
                                    src_client2+='            lst+=\'<button class="yy_svg1 yy__2 yy__2_inactif" disabled="true">\'+this.__ig1.les_svg.poubelle+\'</button>\';\r\n';
                                    src_client2+='        }else{\r\n';
                                    src_client2+='            lst+=\'<button class="yy_svg1 yy__2" rev_clic1="\';\r\n';
                                    src_client2+='            lst+=\'pm1(m1(n1(\'+this.moi+\'),f1(page_confirmation_supprimer1(' + champ_primaire + '(\' + tup.T0_' + champ_primaire + ' + \')))))\';\r\n';
                                    src_client2+='            lst+=\'">\'+this.__ig1.les_svg.poubelle+\'</button>\';\r\n';
                                    src_client2+='        }\r\n';
                                }
                            }
                        }
                    }
                }
                if(fonction_npsiu_trouvee === false){
                    if(ref_delete === ''){
                        src_client2+='                /*\r\n';
                    }
                    src_client2+='        lst+=\'<button class="yy_svg1 yy__2" rev_clic1="';
                    src_client2+='pm1(m1(n1(\'+this.moi+\'),f1(page_confirmation_supprimer1(' + champ_primaire + '(\' + tup.T0_' + champ_primaire + ' + \')))))';
                    src_client2+='">\'+this.__ig1.les_svg.poubelle+\'</button>\';\r\n';
                    if(ref_delete === ''){
                        src_client2+='                */\r\n';
                    }
                }
                if(avec_page_voir1 === 1){
                    if(ref_select === ''){
                        src_client2+='                /*\r\n';
                    }
                    src_client2+='        lst+=\'<button class="yy_svg1 yy__2" rev_clic1="';
                    src_client2+='pm1(m1(n1(\'+this.moi+\'),f1(page_voir1(' + champ_primaire + '(\' + tup.T0_' + champ_primaire + ' + \')))))';
                    src_client2+='">\'+this.__ig1.les_svg.voir+\'</button>\';\r\n';
                    if(ref_select === ''){
                        src_client2+='                */\r\n';
                    }
                }
                if(ref_select === '' || ref_update === ''){
                    src_client2+='                /*\r\n';
                }
                src_client2+='        lst+=\'<button class="yy_svg1 yy__3" rev_clic1="';
                src_client2+='pm1(m1(n1(\'+this.moi+\'),f1(page_modification1(' + champ_primaire + '(\' + tup.T0_' + champ_primaire + ' + \')))))';
                src_client2+='">\'+this.__ig1.les_svg.editer+\'</button>\';\r\n';
                if(ref_select === '' || ref_update === ''){
                    src_client2+='                */\r\n';
                }
                /*
                  =====================================================================================
                */
                if(ref_select === '' || ref_insert === ''){
                    src_client2+='                /*\r\n';
                }
                src_client2+='        lst+=\'<button class="yy_svg1 yy__4" rev_clic1="';
                src_client2+='pm1(m1(n1(\'+this.moi+\'),f1(page_duplication1(' + champ_primaire + '(\' + tup.T0_' + champ_primaire + ' + \')))))';
                src_client2+='">\'+this.__ig1.les_svg.dupliquer+\'</button>\';\r\n';
                if(ref_select === '' || ref_insert === ''){
                    src_client2+='                */\r\n';
                }
                src_client2+='        lst+=\'</div>\';\r\n';
                src_client2+='        return lst;\r\n';
                src_client2+='    }\r\n';
            }
        }
        extrait_trouve=-1;
        for( let i=0 ; i < tableau_des_extraits_client.length ; i++ ){
            if(tableau_des_extraits_client[i].nom_methode_client === 'zones_liste1'){
                extrait_trouve=i;
                break;
            }
        }
        if(extrait_trouve >= 0){
            src_client2+=tableau_des_extraits_client[extrait_trouve].src_js;
        }else{
            if(pour_sous_liste_uniquement === 0){
                src_client2+='    /*\r\n';
                src_client2+='      =============================================================================================================\r\n';
                src_client2+='    */\r\n';
                src_client2+='    zones_liste1( le_colis1 ){\r\n';
                src_client2+='        let o1=\'\';\r\n';
                src_client2+='        if(le_colis1 !== null && le_colis1.__xva.hasOwnProperty(\'liste1\')){\r\n';
                src_client2+='            let lst=\'\';\r\n';
                src_client2+='            for(let i in le_colis1.__xva.liste1.__xva){\r\n';
                src_client2+='                let tup=le_colis1.__xva.liste1.__xva[i];\r\n';
                src_client2+='                lst+=\'<tr>\';\r\n';
                src_client2+='            /' + '*\r\n';
                src_client2+='              =====================================================================================\r\n';
                src_client2+='            *' + '/\n';
                src_client2+='                lst+=\'<td>\';\r\n';
                src_client2+='                lst+=this.liste_des_boutons_action1( tup , le_colis1 );\r\n';
                src_client2+='                lst+=\'</td>\';\r\n';
                src_client2+='            /' + '*\r\n';
                src_client2+='              =====================================================================================\r\n';
                src_client2+='            *' + '/\n';
                /*
                  il peut y avoir plusieurs critères de sélection d'un champ ( exemple priorite = et priorite < )
                  dans ce cas, il faut ne mettre en sortie le champ qu'une seule fois
                */
                var tab_champs_sortie=[];
                for(let i in liste_des_champs_liste_ecran){
                    let el=liste_des_champs_liste_ecran[i];
                    let cle=el.préfixe_du_champ + '_' + el.nom_du_champ;
                    if(tab_champs_sortie.includes( cle )){
                        continue;
                    }
                    let c_est_un_nieme_champ_de_combinaison=null;
                    for(let j in champs_combinaison_liste){
                        for( let k=1 ; k < champs_combinaison_liste[j].combinaison.length ; k++ ){
                            if(cle === champs_combinaison_liste[j].combinaison[k].nom_complet_du_champ){
                                c_est_un_nieme_champ_de_combinaison=k;
                            }
                        }
                    }
                    if(c_est_un_nieme_champ_de_combinaison !== null){
                        continue;
                    }
                    let c_est_un_premier_champ_de_combinaison=null;
                    for(let j in champs_combinaison_liste){
                        if(champs_combinaison_liste[j].combinaison[0].nom_complet_du_champ === cle){
                            c_est_un_premier_champ_de_combinaison=j;
                            break;
                        }
                    }
                    if(el.champ_dans_la_base === null){
                        if(el.nom_du_champ === 'chp_nom_de_connexion_utilisateur' && el.préfixe_du_champ !== 'T0'){
                            /*
                              dans un filtre, on peut avoir besoin d'un champ nom_de_connexion_utilisateur 
                              par exemple : fdl_id_prestataire_missaffect
                            */
                            src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                            src_client2+='            /* cas 0 */\r\n';
                            src_client2+='            lst+=this.__ig1.fi2( tup.' + cle + ' );\r\n';
                            src_client2+='            lst += \'</td>\';\r\n';
                            src_client2+='            /' + '*\r\n';
                            src_client2+='              =====================================================================================\r\n';
                            src_client2+='            *' + '/\n';
                            /* "T1_chp_nom_de_connexion_utilisateur" : {"défaut" : '' ,"masqué" : false ,"nom" : 'nom prestataire' ,"taille" : 8} , */
                        }
                        /*
                          le champ fait référence à une table dans une autre base
                          exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                          que le champ commercial fait référence la table "utilisateur"
                        */
                        continue;
                    }
                    if(el.champ_dans_la_base.genre_objet_du_champ
                           && (el.champ_dans_la_base.genre_objet_du_champ.che_est_tsm_genre === 1
                               || el.champ_dans_la_base.genre_objet_du_champ.che_est_tsc_genre === 1
                               || el.champ_dans_la_base.genre_objet_du_champ.che_est_nur_genre === 1)
                    ){
                        continue;
                    }
                    tab_champs_sortie.push( cle );
                    let fonction_pour_liste1='';
                    /*
                      if(cle === 'T0_chp_mot_de_passe_utilisateur'){
                      debugger;
                      }
                    */
                    if(this.#obj_table.champs.hasOwnProperty( el.nom_du_champ )
                           && this.#obj_table.champs[el.nom_du_champ].meta.hasOwnProperty( 'fonction_pour_liste1' )
                    ){
                        fonction_pour_liste1=this.#obj_table.champs[el.nom_du_champ].meta.fonction_pour_liste1.replace( /¶CRLF¶/g , '\r\n' ).replace( /¶LF¶/g , '\n' ).replace( /¶CR¶/g , '\r' ).trim();
                        fonction_pour_liste1=fonction_pour_liste1.replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' );
                        /* hugues */
                        let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( fonction_pour_liste1 , {} );
                        if(obj1.__xst !== __xsu){
                            return({"__xst" : __xsu ,"__xme" : "erreur de conversion de la fonction_pour_liste1 pour " + cle + " " + this.__ig1.nl2()});
                        }
                        fonction_pour_liste1=obj1.__xva;
                    }
                    if(el.champ_dans_la_base.espece_du_champ === 'TEXT'){
                        let lng_txt='';
                        let largeur_colonne='';
                        if(el.préfixe_du_champ === 'T0'){
                            if(this.#obj_table.champs[el.champ_dans_la_base.nom_du_champ].longueur_du_champ.indexOf( '.' ) > 0){
                                let tt=this.#obj_table.champs[el.champ_dans_la_base.nom_du_champ].longueur_du_champ;
                                lng_txt=tt.substr( tt.indexOf( '.' ) + 1 );
                            }
                        }else{
                            if(el.champ_dans_la_base.longueur_du_champ.indexOf( '.' ) > 0){
                                let tt=el.champ_dans_la_base.longueur_du_champ;
                                lng_txt=tt.substr( tt.indexOf( '.' ) + 1 );
                            }
                        }
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            src_client2+='                /*\r\n';
                            src_client2+='                  =====================================================================================\r\n';
                            src_client2+='                  combinaison ' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '\r\n';
                            src_client2+='                */;\r\n';
                            if(champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne !== ''){
                                src_client2+='            lst += \'<td style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne + '">\';\r\n';
                            }else{
                                src_client2+='            lst += \'<td style="max-width:24em;overflow:hidden;">\';\r\n';
                            }
                        }else{
                            src_client2+='            lst += \'<td style="max-width:24em;overflow:hidden;">\';\r\n';
                        }
                        src_client2+='            /* cas 1 */\r\n';
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            const pref1=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[0];
                            if(pref1 && pref1.htm_pref !== ''){
                                src_client2+='            lst+=\'' + pref1.htm_pref.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\';\r\n';
                            }
                        }
                        if(fonction_pour_liste1 !== ''){
                            src_client2+='            ' + fonction_pour_liste1 + '\r\n';
                        }else{
                            src_client2+='            lst+=this.__ig1.fi2( tup.' + cle + ').substr( 0 , ' + lng_txt + ' );\r\n';
                        }
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            const post1=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[0];
                            if(post1 && post1.htm_post !== ''){
                                src_client2+='            lst+=\'' + post1.htm_post.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\';\r\n';
                            }
                            for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                src_client2+='            /* cas 2 */\r\n';
                                src_client2+='            lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                            }
                        }
                    }else if(el.champ_dans_la_base.espece_du_champ === 'VARCHAR'){
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            src_client2+='                /*\r\n';
                            src_client2+='                  =====================================================================================\r\n';
                            src_client2+='                  combinaison ' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '\r\n';
                            src_client2+='                */;\r\n';
                            if(champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne !== ''){
                                src_client2+='            lst += \'<td style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne + '">\';\r\n';
                            }else{
                                src_client2+='            lst += \'<td style="text-align:left;">\';\r\n';
                            }
                        }else{
                            src_client2+='            lst += \'<td style="text-align:left;">\';\r\n';
                        }
                        if(el.champ_dans_la_base.table_mere === 'tbl_grandeurs'){
                            src_client2+='            /* cas 3.1 */\r\n';
                            src_client2+='            /* lst+=this.__ig1.fi2( tup.' + cle + '); */\r\n';
                        }else{
                            if(c_est_un_premier_champ_de_combinaison !== null){
                                let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[0];
                                src_client2+='            /* cas 3.2 */\r\n';
                                src_client2+='            lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                            }else{
                                if(fonction_pour_liste1 !== ''){
                                    src_client2+='            /* cas 3.3 */\r\n';
                                    src_client2+='            ' + fonction_pour_liste1 + '\r\n';
                                }else{
                                    src_client2+='            /* cas 3.4 */\r\n';
                                    src_client2+='            lst+=this.__ig1.fi2( tup.' + cle + ');\r\n';
                                }
                            }
                        }
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                if(combi.nom_complet_du_champ.indexOf( 'chp_cle_grandeur' ) >= 0){
                                    src_client2+='                /* cas 4.1 */\r\n';
                                    src_client2+='                lst+=\'' + combi.htm_pref;
                                    src_client2+='<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">';
                                    src_client2+='\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                }else{
                                    let nom_complet_du_champ=combi.nom_complet_du_champ;
                                    let est_une_reference_a_grandeur=false;
                                    if(nom_complet_du_champ.substr( 0 , 3 ) === 'T0_'){
                                        let nom_reduit_du_champ=nom_complet_du_champ.substr( 3 );
                                        if(this.#obj_table.champs[nom_reduit_du_champ].hasOwnProperty( 'table_mere' )
                                               && this.#obj_table.champs[nom_reduit_du_champ].table_mere === 'tbl_grandeurs'
                                        ){
                                            est_une_reference_a_grandeur=true;
                                        }
                                    }
                                    if(est_une_reference_a_grandeur === true){
                                        src_client2+='                /* cas 4.2 */\r\n';
                                        /* src_client2+='                /'+'* lst+=\' \' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ); *'+'/\r\n'; */
                                        src_client2+='                if(tup.' + combi.nom_complet_du_champ + ' !== null){\r\n';
                                        src_client2+='                    lst+=\'' + combi.htm_pref + '\';\r\n';
                                        src_client2+='                    lst+=this.__ig1.rendu_lst_grandeur1( ' + chi_id_basedd_de_reference + ' , tup.' + combi.nom_complet_du_champ + ' );\r\n';
                                        src_client2+='                    lst+=\'' + combi.htm_post + '\';\r\n';
                                        src_client2+='                }\r\n';
                                    }else{
                                        if(combi.prefix === 'T0'){
                                            src_client2+='                /* cas 4.3 */\r\n';
                                            if(this.#obj_table.champs[combi.nom_du_champ].genre_numerique_du_champ === 5){
                                                src_client2+='                lst+=\'' + combi.htm_pref + '\';\r\n';
                                                src_client2+='                if(tup.' + combi.nom_complet_du_champ + ' === 0){\r\n';
                                                src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                                src_client2+='                }else{\r\n';
                                                src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                                src_client2+='                }\r\n';
                                            }else if(this.#obj_table.champs[combi.nom_du_champ].genre_numerique_du_champ === 25){
                                                src_client2+='                lst+=\'' + combi.htm_pref + '\';\r\n';
                                                src_client2+='                if(tup.' + combi.nom_complet_du_champ + ' === 1){\r\n';
                                                src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                                src_client2+='                }else if(tup.' + combi.nom_complet_du_champ + ' === 0){\r\n';
                                                src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                                src_client2+='                }\r\n';
                                            }else{
                                                src_client2+='                lst+=\'' + combi.htm_pref;
                                                src_client2+='<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">';
                                                if(this.#obj_table.champs[combi.nom_du_champ].hasOwnProperty( 'table_mere' )
                                                       && this.#obj_table.champs[combi.nom_du_champ].table_mere !== ''
                                                ){
                                                    src_client2+='(\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \') </span>\';\r\n';
                                                }else{
                                                    src_client2+='\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                                }
                                            }
                                        }else{
                                            src_client2+='                /* cas 4.4 */\r\n';
                                            src_client2+='                lst+=\'' + combi.htm_pref;
                                            src_client2+='<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">';
                                            src_client2+='\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                        }
                                    }
                                }
                            }
                        }
                    }else{
                        /* autre que VARCHAR et TEXT */
                        if(liste_des_champs_liste_ecran[i].champ_dans_la_base.genre_objet_du_champ.cht_parmis_genre === '0,1'
                               && liste_des_champs_liste_ecran[i].champ_dans_la_base.genre_objet_du_champ.cht_valeur_init_genre === '0'
                               && liste_des_champs_liste_ecran[i].champ_dans_la_base.genre_objet_du_champ.chp_espece_genre === 'INTEGER'
                        ){
                            if(c_est_un_premier_champ_de_combinaison !== null){
                                src_client2+='                /*\r\n';
                                src_client2+='                  =====================================================================================\r\n';
                                src_client2+='                  combinaison ' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '\r\n';
                                src_client2+='                */;\r\n';
                            }
                            if(c_est_un_premier_champ_de_combinaison !== null
                                   && champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne !== ''
                            ){
                                src_client2+='            lst += \'<td style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne + '">\';\r\n';
                            }else{
                                src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                            }
                            src_client2+='                /* cas 5 */\r\n';
                            src_client2+='                if(tup.' + cle + ' === 1){\r\n';
                            src_client2+='                    lst+=\'<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;">\'+this.__ig1.les_svg.rond_vert1+\'</div>\';\r\n';
                            src_client2+='                }else{\r\n';
                            src_client2+='                    lst+=\'<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;">\'+this.__ig1.les_svg.rond_rouge1+\'</div>\';\r\n';
                            src_client2+='                }\r\n';
                            if(c_est_un_premier_champ_de_combinaison !== null){
                                for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                    let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                    if(combi.prefix === 'T0'){
                                        if(this.#obj_table.champs[combi.nom_du_champ].genre_numerique_du_champ === 5
                                               || this.#obj_table.champs[combi.nom_du_champ].genre_numerique_du_champ === 25
                                        ){
                                            src_client2+='        /* cas 6.0 */\r\n';
                                            if(combi.htm_pref !== ''){
                                                src_client2+='        lst+=\'' + combi.htm_pref + '\'\r\n';
                                            }
                                            src_client2+='        if(tup.' + combi.nom_complet_du_champ + ' === 1){\r\n';
                                            src_client2+='            lst+=\'<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                            src_client2+='        }else{\r\n';
                                            src_client2+='            lst+=\'<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                            src_client2+='        }\r\n';
                                            if(combi.htm_post !== ''){
                                                src_client2+='        lst+=\'' + combi.htm_post + '\'\r\n';
                                            }
                                        }else{
                                            src_client2+='        /* cas 6.1 */\r\n';
                                            if(combi.htm_pref !== ''){
                                                src_client2+='            lst+=\'' + combi.htm_pref + '\'\r\n';
                                            }
                                            if(this.#obj_bdd[this.#nom_de_la_table].champs[combi.nom_du_champ].hasOwnProperty( 'table_mere' )
                                                   && this.#obj_bdd[this.#nom_de_la_table].champs[combi.nom_du_champ].table_mere !== ''
                                            ){
                                                src_client2+='            lst+=\'(\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \') \';\r\n';
                                            }else{
                                                src_client2+='            lst+=this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' );\r\n';
                                            }
                                            if(combi.htm_post !== ''){
                                                src_client2+='            lst+=\'' + combi.htm_post + '\'\r\n';
                                            }
                                        }
                                    }else{
                                        if(combi.htm_pref !== ''){
                                            src_client2+='            lst+=\'' + combi.htm_pref + '\'\r\n';
                                        }
                                        src_client2+='            /* cas 6.2 */\r\n';
                                        src_client2+='            lst+=this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' );\r\n';
                                        if(combi.htm_post !== ''){
                                            src_client2+='            lst+=\'' + combi.htm_post + '\'\r\n';
                                        }
                                    }
                                }
                            }
                        }else{
                            if(c_est_un_premier_champ_de_combinaison !== null){
                                src_client2+='                /*\r\n';
                                src_client2+='                  =====================================================================================\r\n';
                                src_client2+='                  combinaison ' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '\r\n';
                                src_client2+='                */;\r\n';
                                if(champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne !== ''){
                                    src_client2+='            lst += \'<td style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_colonne + '">\';\r\n';
                                }else{
                                    src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                                }
                            }else{
                                src_client2+='            lst += \'<td style="text-align:center;">\';\r\n';
                            }
                            if(liste_des_champs_liste_ecran[i].champ_dans_la_base.hasOwnProperty( 'table_mere' )
                                   && liste_des_champs_liste_ecran[i].champ_dans_la_base.table_mere !== ''
                            ){
                                if(c_est_un_premier_champ_de_combinaison !== null){
                                    if(liste_des_champs_liste_ecran[i].champ_dans_la_base.table_mere === 'tbl_grandeurs'){
                                        src_client2+='                /* cas 7.1 */\r\n';
                                        src_client2+='                if(tup.' + cle + ' !== null){\r\n';
                                        if(this.__ig1.est_num( el.champ_dans_la_base.base_mere )){
                                            src_client2+='                    lst+=this.__ig1.rendu_lst_grandeur1( ' + el.champ_dans_la_base.base_mere + ' , tup.' + cle + ' )\r\n';
                                        }else{
                                            src_client2+='                    lst+=this.__ig1.rendu_lst_grandeur1( ' + chi_id_basedd_de_reference + ' , tup.' + cle + ' )\r\n';
                                        }
                                        src_client2+='                }\r\n';
                                        /* src_client2+='                /_* lst+=\'(\' + this.__ig1.fi2( tup.' + cle + ' ) + \')\' *_/;\r\n'; */
                                    }else{
                                        src_client2+='                /* cas 7.2 */\r\n';
                                        src_client2+='                lst+=\'(\' + this.__ig1.fi2( tup.' + cle + ' ) + \')\';\r\n';
                                    }
                                }else{
                                    if(liste_des_champs_liste_ecran[i].champ_dans_la_base.table_mere === 'tbl_grandeurs'){
                                        /*
                                          src_client2+='                /' + '* cas 8.1 *' + '/\r\n';
                                          src_client2+='                /' + '* lst+=\'(\' + this.__ig1.fi2( tup.' + cle + ' ) + \')\'; *' + '/\r\n';
                                        */
                                        src_client2+='                if(tup.' + cle + ' !== null){\r\n';
                                        if(this.__ig1.est_num( el.champ_dans_la_base.base_mere )){
                                            src_client2+='                    lst+=this.__ig1.rendu_lst_grandeur1( ' + el.champ_dans_la_base.base_mere + ' , tup.' + cle + ' );\r\n';
                                        }else{
                                            src_client2+='                    lst+=this.__ig1.rendu_lst_grandeur1( ' + chi_id_basedd_de_reference + ' , tup.' + cle + ' );\r\n';
                                        }
                                        src_client2+='                }\r\n';
                                    }else{
                                        src_client2+='                /* cas 8.2 */\r\n';
                                        src_client2+='                lst+=\'(\' + this.__ig1.fi2( tup.' + cle + ' ) + \')\';\r\n';
                                    }
                                }
                            }else{
                                if(c_est_un_premier_champ_de_combinaison !== null){
                                    let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[0];
                                    if(combi.nom_complet_du_champ === cle){
                                        src_client2+='                /* cas 9.0.1 */\r\n';
                                        src_client2+='                lst+=\'' + combi.htm_pref + '<span';
                                        src_client2+=' class="' + combi.htm_clas + '"';
                                        src_client2+=' style="' + combi.htm_prop + '">';
                                        src_client2+='\' +';
                                        if(combi.espece_du_champ === 'DECIMAL'){
                                            src_client2+='this.__ig1.__fnts_c_et_s.fmt_dec1(tup.' + combi.nom_complet_du_champ + ' , ' + combi.nombre_de_decimales + ' )';
                                            /* src_client2+='tup.' + combi.nom_complet_du_champ + '.toLocaleString( undefined , {"minimumFractionDigits" : '+combi.nombre_de_decimales +'} )'; */
                                        }else{
                                            src_client2+='this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ')';
                                        }
                                        src_client2+=' + \'</span>' + combi.htm_post + '\';\r\n';
                                    }else{
                                        src_client2+='                /* cas 9.0.2 */\r\n';
                                        src_client2+='                lst+=this.__ig1.fi2( tup.' + cle + ' );\r\n';
                                    }
                                }else{
                                    if(champ_primaire === el.nom_du_champ && el.préfixe_du_champ === 'T0'){
                                        src_client2+='                /* cas 9.1.0 */\r\n';
                                        src_client2+='                lst+=\'<span data-' + champ_primaire + '="\' + this.__ig1.fi2( tup.' + cle + ' ) + \'">\' + this.__ig1.fi2( tup.' + cle + ' ) + \'</span>\';\r\n';
                                    }else{
                                        if(el.champ_dans_la_base.genre_numerique_du_champ === 5){
                                            src_client2+='                /* cas 9.1.1 */\r\n';
                                            src_client2+='                if(tup.' + cle + ' === 0){\r\n';
                                            src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                            src_client2+='                }else{\r\n';
                                            src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                            src_client2+='                }\r\n';
                                        }else if(el.champ_dans_la_base.genre_numerique_du_champ === 25){
                                            src_client2+='                /* cas 9.1.2 */\r\n';
                                            src_client2+='                if(tup.' + cle + ' === 0){\r\n';
                                            src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                            src_client2+='                }else if(tup.' + cle + ' === 1){\r\n';
                                            src_client2+='                    lst+=\'<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                            src_client2+='                }\r\n';
                                        }else{
                                            src_client2+='                /* cas 9.1.3 */\r\n';
                                            if(el.champ_dans_la_base.espece_du_champ === 'DECIMAL'){
                                                /* src_client2+='                lst+=tup.' + cle + '.toLocaleString( undefined , {"minimumFractionDigits" : ' + el.nombre_de_decimales + '} );\r\n'; */
                                                src_client2+='                lst+=this.__ig1.__fnts_c_et_s.fmt_dec1(tup.' + cle + ' , ' + el.nombre_de_decimales + ');\r\n';
                                            }else{
                                                src_client2+='                lst+=tup.' + cle + ';\r\n';
                                            }
                                        }
                                    }
                                }
                            }
                            if(c_est_un_premier_champ_de_combinaison !== null){
                                for( let j=1 ; j < champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison.length ; j++ ){
                                    let combi=champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].combinaison[j];
                                    let nom_complet_du_champ=combi.nom_complet_du_champ;
                                    let est_une_reference_a_grandeur=0;
                                    if(nom_complet_du_champ.substr( 0 , 3 ) === 'T0_'){
                                        let nom_reduit_du_champ=nom_complet_du_champ.substr( 3 );
                                        if(this.#obj_table.champs[nom_reduit_du_champ].hasOwnProperty( 'table_mere' )
                                               && this.#obj_table.champs[nom_reduit_du_champ].table_mere === 'tbl_grandeurs'
                                        ){
                                            est_une_reference_a_grandeur=this.#obj_table.champs[nom_reduit_du_champ].meta.chi_id_parametre;
                                        }
                                    }
                                    if(est_une_reference_a_grandeur > 0){
                                        src_client2+='                /* cas 10.1 */\r\n';
                                        src_client2+='                if(tup.T0_' + nom_complet_du_champ.substr( 3 ) + '){\r\n';
                                        src_client2+='                    lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.rendu_lst_grandeur1( ' + chi_id_basedd_de_reference + ' , tup.T0_' + nom_complet_du_champ.substr( 3 ) + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                        src_client2+='                }\r\n';
                                    }else{
                                        if(combi.nom_complet_du_champ.substr( 0 , 3 ) === 'T0_'){
                                            let le_champ=this.#obj_bdd[this.#nom_de_la_table].champs[combi.nom_complet_du_champ.substr( 3 )];
                                            if(le_champ.espece_du_champ === 'TEXT'){
                                                let longueur_du_champ=this.#obj_bdd[this.#nom_de_la_table].champs[combi.nom_complet_du_champ.substr( 3 )].longueur_du_champ;
                                                let sub_a_prendre=longueur_du_champ.substr( longueur_du_champ.indexOf( '.' ) + 1 );
                                                src_client2+='                /* cas 10.2.0 */\r\n';
                                                src_client2+='                lst+=\'' + combi.htm_pref + '';
                                                src_client2+='<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ').substr( 0 , ' + sub_a_prendre + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                            }else{
                                                if(combi.le_champ_dans_la_base.genre_numerique_du_champ === 5){
                                                    if(combi.nom_complet_du_champ === 'T0_fld_phare_echa'){
                                                        debugger;
                                                    }
                                                    src_client2+='                /* cas 10.2.1 */\r\n';
                                                    src_client2+='                if(tup.' + combi.nom_complet_du_champ + ' === 1){\r\n';
                                                    src_client2+='                    lst+=\'<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;">\' + this.__ig1.les_svg.rond_vert1 + \'</div>\';\r\n';
                                                    src_client2+='                }else{\r\n';
                                                    src_client2+='                    lst+=\'<div style="display:inline-block;height:var(--t_police);width:var(--t_police);margin:0 auto;">\' + this.__ig1.les_svg.rond_rouge1 + \'</div>\';\r\n';
                                                    src_client2+='                }\r\n';
                                                }else{
                                                    src_client2+='                /* cas 10.2.2 */\r\n';
                                                    src_client2+='                lst+=\'' + combi.htm_pref + '<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + ';
                                                    if(combi.espece_du_champ === 'DECIMAL'){
                                                        /* src_client2+='tup.' + combi.nom_complet_du_champ + '.toLocaleString( undefined , {"minimumFractionDigits" : '+combi.nombre_de_decimales +'} )'; */
                                                        src_client2+='this.__ig1.__fnts_c_et_s.fmt_dec1( tup.' + combi.nom_complet_du_champ + ' , ' + combi.nombre_de_decimales + ' )';
                                                    }else{
                                                        src_client2+='this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' )';
                                                    }
                                                    src_client2+=' + \'</span>' + combi.htm_post + '\';\r\n';
                                                }
                                            }
                                        }else{
                                            src_client2+='                /* cas 10.2.2 */\r\n';
                                            src_client2+='                lst+=\'' + combi.htm_pref + '';
                                            src_client2+='<span class="' + combi.htm_clas + '" style="' + combi.htm_prop + '">\' + this.__ig1.fi2( tup.' + combi.nom_complet_du_champ + ' ) + \'</span>' + combi.htm_post + '\';\r\n';
                                        }
                                    }
                                }
                            }
                        }
                    }
                    src_client2+='            lst += \'</td>\';\r\n';
                    src_client2+='            /' + '*\r\n';
                    src_client2+='              =====================================================================================\r\n';
                    src_client2+='            *' + '/\n';
                }
                src_client2+='                lst+=\'</tr>\';\r\n';
                src_client2+='            }\r\n';
                src_client2+='            if(lst !== \'\'){\r\n';
                src_client2+='                o1+=\'<div class="yy_conteneur_table">\';\r\n';
                src_client2+='                o1+=\'<table>\';\r\n';
                src_client2+='                o1+=\'<tr>\';\r\n';
                src_client2+='                o1+=\'<th>action</th>\';\r\n';
                tab_champs_sortie=[];
                for(let i in liste_des_champs_liste_ecran){
                    let el=liste_des_champs_liste_ecran[i];
                    let cle_Tn=liste_des_champs_liste_ecran[i].préfixe_du_champ;
                    let nom_du_champ=liste_des_champs_liste_ecran[i].nom_du_champ;
                    let cle=liste_des_champs_liste_ecran[i].préfixe_du_champ + '_' + nom_du_champ;
                    if(tab_champs_sortie.includes( cle )){
                    }else{
                        let el=liste_des_champs_liste_ecran[i];
                        let cle=el.préfixe_du_champ + '_' + el.nom_du_champ;
                        let c_est_un_premier_champ_de_combinaison=null;
                        for(let j in champs_combinaison_liste){
                            if(champs_combinaison_liste[j].combinaison[0].nom_complet_du_champ === cle){
                                c_est_un_premier_champ_de_combinaison=j;
                                break;
                            }
                        }
                        if(c_est_un_premier_champ_de_combinaison !== null){
                            if(champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].hasOwnProperty( 'format_entete' )
                                   && champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_entete !== ''
                            ){
                                src_client2+='                o1+=/* combinaison */\'<th style="' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].format_entete + '">' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '</th>\';\r\n';
                            }else{
                                src_client2+='                o1+=/* combinaison */\'<th>' + champs_combinaison_liste[c_est_un_premier_champ_de_combinaison].entete_liste + '</th>\';\r\n';
                            }
                            continue;
                        }
                        let c_est_un_nieme_champ_de_combinaison=null;
                        for(let j in champs_combinaison_liste){
                            for( let k=1 ; k < champs_combinaison_liste[j].combinaison.length ; k++ ){
                                if(cle === champs_combinaison_liste[j].combinaison[k].nom_complet_du_champ){
                                    c_est_un_nieme_champ_de_combinaison=k;
                                }
                            }
                        }
                        if(c_est_un_nieme_champ_de_combinaison !== null){
                            continue;
                        }
                        if(el.champ_dans_la_base === null){
                            /*
                              le champ fait référence à une table dans une autre base
                              exemple T1_chp_nom_de_connexion_utilisateur alors qu'on est sur la table client et
                              que le champ commercial fait référence la table "utilisateur"
                            */
                            if(el.nom_du_champ === 'chp_nom_de_connexion_utilisateur' && el.préfixe_du_champ !== 'T0'){
                                src_client2+='                o1+=/* chp_nom_de_connexion_utilisateur */\'<th>nom</th>\';\r\n';
                            }
                        }else{
                            if(el.champ_dans_la_base.genre_objet_du_champ
                                   && (el.champ_dans_la_base.genre_objet_du_champ.che_est_tsm_genre === 1
                                       || el.champ_dans_la_base.genre_objet_du_champ.che_est_tsc_genre === 1
                                       || el.champ_dans_la_base.genre_objet_du_champ.che_est_nur_genre === 1)
                            ){
                                continue;
                            }
                            tab_champs_sortie.push( cle );
                            if(nom_du_champ == 'fld_dtcmd_cmdfmp'){
                                /* debugger; */
                            }
                            src_client2+='                o1+=/* ' + nom_du_champ + ' */\'<th';
                            if(liste_des_champs_liste_ecran[i].préfixe_du_champ === 'T0'){
                                if(liste_des_champs_liste_ecran[i].champ_dans_la_base.genre_numerique_du_champ === 22){
                                    src_client2+=' class="yy_dt1"';
                                }
                                src_client2+='>';
                                src_client2+=liste_des_champs_liste_ecran[i].champ_dans_la_base.meta.nom_bref_du_champ;
                            }else{
                                let nom_affiche='';
                                if(nom_affiche === ''){
                                    nom_affiche=liste_des_champs_liste_ecran[i].champ_dans_la_base.meta.entete_distant_du_champ;
                                }
                                if(table_de_reference === liste_de_tables_liste_ecran[cle_Tn].nom_de_la_table){
                                    nom_affiche+=' parent';
                                }
                                if(liste_des_champs_liste_ecran[i].champ_dans_la_base.genre_numerique_du_champ === 22){
                                    src_client2+=' class="yy_dt1"';
                                }
                                src_client2+='>';
                                src_client2+=nom_affiche;
                            }
                            src_client2+='</th>\';\r\n';
                        }
                    }
                }
                src_client2+='                o1+=\'</tr>\';\r\n';
                src_client2+='                o1+=lst;\r\n';
                src_client2+='                o1+=\'</table>\';\r\n';
                src_client2+='                o1+=\'</div>\';\r\n';
                src_client2+='            }else{\r\n';
                src_client2+='                o1+=this.__ig1.la_liste_est_vide();\r\n';
                src_client2+='            }\r\n';
                src_client2+='        }\r\n';
                src_client2+='        if(this.__ig1.__deverminage === 2){\r\n';
                src_client2+='            o1=\'<div class="yy__4">' + ref_liste_ecran + '</div>\' + o1\r\n';
                src_client2+='        }\r\n';
                src_client2+='        return(o1);\r\n';
                src_client2+='    }\r\n';
                /*
                */
            }
        }
        src_client2+='    /*\r\n';
        src_client2+='      =============================================================================================================\r\n';
        src_client2+='    */\r\n';
        src_client2+='}\n';
        src_client2+='export{' + this.#nom_de_la_classe_générée2 + ' as ' + this.#nom_de_la_classe_générée2 + '};\r\n';
        /*
          
        */
        if(pour_sous_liste_uniquement === 0){
            extrait_trouve=-1;
            for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
                if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'liste1'){
                    extrait_trouve=i;
                    break;
                }
            }
            if(extrait_trouve >= 0){
                src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
            }else{
                src_serveur_js2+='    /*\r\n';
                src_serveur_js2+='      =============================================================================================================\r\n';
                src_serveur_js2+='    */\r\n';
                src_serveur_js2+='    async liste1( mat , d , __db1=null ){\r\n';
                src_serveur_js2+='        if(!this.__ig1.donnees_recues.__xva.hasOwnProperty(\'__complements_sous_liste\')){\r\n';
                src_serveur_js2+='            this.__ig1.donnees_recues.__xva[\'__complements_sous_liste\']={};\r\n';
                src_serveur_js2+='        }\r\n';
                src_serveur_js2+='        return(await this.filtre1( mat , d , __db1 ));\r\n';
                src_serveur_js2+='    }\r\n';
            }
        }
        src_serveur_js2+='    /*\r\n';
        src_serveur_js2+='      =============================================================================================================\r\n';
        src_serveur_js2+='    */\r\n';
        src_serveur_js2+='    moi=\'' + this.#nom_de_la_classe_générée2 + '\';\r\n';
        src_serveur_js2+='    __ig1=null;\r\n';
        src_serveur_js2+='    __variables_module={};\r\n';
        extrait_trouve=-1;
        for( let i=0 ; i < tableau_des_extraits_serveur.length ; i++ ){
            if(tableau_des_extraits_serveur[i].nom_methode_serveur === 'constructor'){
                extrait_trouve=i;
                break;
            }
        }
        if(extrait_trouve >= 0){
            src_serveur_js2+=tableau_des_extraits_serveur[extrait_trouve].src_js;
        }else{
            src_serveur_js2+='    /*\r\n';
            src_serveur_js2+='      =============================================================================================================\r\n';
            src_serveur_js2+='    */\r\n';
            src_serveur_js2+='    constructor( __ig1 ){\r\n';
            src_serveur_js2+='        this.__ig1=__ig1;\r\n';
            src_serveur_js2+='    }\r\n';
        }
        src_serveur_js2+='    /*\r\n';
        src_serveur_js2+='      =============================================================================================================\r\n';
        src_serveur_js2+='    */\r\n';
        src_serveur_js2+='}\r\n';
        src_serveur_js2+='export{' + this.#nom_de_la_classe_générée2 + ' as ' + this.#nom_de_la_classe_générée2 + '};\r\n';
        /* JS_client2  src_client2 */
        let tempo_js_client_2=this.#_developpement1.normaliser_javascript( src_client2 );
        if(tempo_js_client_2.__xst === __xsu){
            document.getElementById( 'JS_client2' ).value=tempo_js_client_2.rev_vers_js.__xva;
        }else{
            this.__ig1.ajoute_message( {"__xst" : __xal ,"__xme" : 'Erreur dans le javascript CLIENT généré' + this.__ig1.__rev1.nl2()} );
            document.getElementById( 'JS_client2' ).value=src_client2;
            this.__ig1.affiche_les_messages();
        }
        let cc=this.#_developpement1.normaliser_javascript( src_serveur_js2 );
        if(cc.__xst === __xsu){
            /* document.getElementById( 'serveur_js2' ).value=src_serveur_js2; */
            document.getElementById( 'serveur_js2' ).value=cc.rev_vers_js.__xva;
        }else{
            this.__ig1.ajoute_message( {"__xst" : __xal ,"__xme" : 'Erreur dans le javascript SERVEUR généré' + this.__ig1.__rev1.nl2()} );
            document.getElementById( 'serveur_js2' ).value=src_serveur_js2;
            this.__ig1.affiche_les_messages();
        }
        /*
          let bb=this.#_developpement1.normaliser_javascript( o2 );
          if(bb.__xst === __xsu){
          document.getElementById( 'js_bdd1' ).value=bb.rev_vers_js.__xva;
          }else{
          this.__ig1.ajoute_message( {"__xst" : __xif ,"__xme" : 'Erreur dans le javascript généré' + this.__ig1.__rev1.nl2()} );
          document.getElementById( 'js_bdd1' ).value=o2;
          this.__ig1.affiche_les_messages();
          }
        */
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajoute_suggestion_du_champ( obj_champ ){
        let tab=[];
        let les_suggestions=[];
        if(obj_champ.meta.hasOwnProperty( 'suggestion_du_champ' ) && obj_champ.meta.suggestion_du_champ !== ''){
            let obj_mat_rev=this.__ig1.__rev1.rev_tcm( obj_champ.meta.suggestion_du_champ );
            if(obj_mat_rev.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : 'Erreur de convertion de suggestion_du_champ pour le champ "' + obj_champ.nom_du_champ + '" '});
            }
            let mat1=obj_mat_rev.__xva;
            let l01=mat1.length;
            for( let i=1 ; i < l01 ; i=mat1[i][12] ){
                let tt='';
                if(mat1[i][4] === 0){
                    tt=mat1[i][1];
                }else if(mat1[i][4] === 1){
                    tt=mat1[i][1].replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' );
                }else if(mat1[i][4] === 2){
                    tt=mat1[i][1].replace( /\\\\/g , '\\' ).replace( /\\`/g , '`' );
                }else if(mat1[i][4] === 3){
                    tt=mat1[i][1].replace( /\\\\/g , '\\' ).replace( /\\"/g , '"' );
                }else{
                    tt='';
                }
                tab.push( tt.replace( /\'/g , '&apos;' ).replace( /"/g , '&quot;' ).replace( /\\/g , '&#92;' ).replace( /`/g , '&#96;' ) );
            }
        }
        return({"les_suggestions" : tab});
    }
    /*
      =============================================================================================================
    */
    pre_selectionner( p ){
        for(let type_requete in this.#liste_des_types_de_requetes){
            this.#liste_des_types_de_requetes[type_requete]=false;
            let lst=document.getElementById( 'reference_requete_' + type_requete ).getElementsByTagName( 'option' );
            if(lst.length >= 2){
                this.#liste_des_types_de_requetes[type_requete]=true;
                let chi_id_requete=parseInt( lst[lst.length - 1].value , 10 );
                document.getElementById( 'reference_requete_' + type_requete ).value=chi_id_requete;
                document.getElementById( 'libelle_de_la_requete_' + type_requete ).innerHTML='' + this.__ig1.__liste_des_sql[chi_id_requete].cht_sql_requete + '';
                document.getElementById( 'bouton_aller_a_la_requete_' + type_requete ).style.visibility='visible';
                document.getElementById( 'bouton_aller_a_la_requete_' + type_requete ).setAttribute( 'data-chi_id_requete' , chi_id_requete );
            }else{
                document.getElementById( 'bouton_aller_a_la_requete_' + type_requete ).style.visibility='hidden';
                document.getElementById( 'bouton_aller_a_la_requete_' + type_requete ).setAttribute( 'data-chi_id_requete' , '' );
            }
        }
        if(this.#liste_des_types_de_requetes.liste_ecran === true){
            document.getElementById( 'gererer_le_js_bdd1' ).style.visibility='visible';
            this.#rev_extrait_mat=null;
            let obj=this.recupere_elements_pour_générer_les_programmes( null );
            if(obj.__xst === __xsu){
            }else{
                this.__ig1.affiche_les_messages();
            }
        }else{
            document.getElementById( 'gererer_le_js_bdd1' ).style.visibility='hidden';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    aller_a_la_requete( mat , d ){
        const l01=mat.length;
        let zone='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if((mat[i][1] === 'liste_ecran'
                       || mat[i][1] === 'select'
                       || mat[i][1] === 'insert'
                       || mat[i][1] === 'update'
                       || mat[i][1] === 'delete')
                   && mat[i][2] == 'c'
            ){
                zone=mat[i][1];
            }
        }
        if(zone !== ''){
            let chi_id_requete=parseInt( document.getElementById( 'bouton_aller_a_la_requete_' + zone ).getAttribute( 'data-chi_id_requete' ) , 10 );
            let tm1='m1(n1(x_ecran_concevoir_une_requete1),f1(page_requete1(chi_id_requete(' + chi_id_requete + '))))';
            let omat1=this.__ig1.__rev1.rev_tm( tm1 );
            this.__ig1.__xac( omat1.__xva , 0 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_une_requete( mat , d ){
        let zone_select='';
        let zone_pre='';
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'zone_select' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_select=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_pre' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_pre=mat[i + 1][1];
            }
        }
        if(zone_select !== '' && zone_pre !== ''){
            if(document.getElementById( zone_select ).value === ''){
                document.getElementById( zone_pre ).innerHTML='';
                document.getElementById( 'bouton_aller_a_la_requete_' + zone_select.substr( 18 ) ).style.visibility='hidden';
                document.getElementById( 'bouton_aller_a_la_requete_' + zone_select.substr( 18 ) ).setAttribute( 'data-chi_id_requete' , '' );
            }else{
                document.getElementById( zone_pre ).innerHTML='' + this.__ig1.__liste_des_sql[document.getElementById( zone_select ).value].cht_sql_requete + '';
                document.getElementById( 'bouton_aller_a_la_requete_' + zone_select.substr( 18 ) ).style.visibility='visible';
                document.getElementById( 'bouton_aller_a_la_requete_' + zone_select.substr( 18 ) ).setAttribute( 'data-chi_id_requete' , document.getElementById( zone_select ).value );
            }
        }
        let tous_remplis=true;
        for(let type_requete in this.#liste_des_types_de_requetes){
            this.#liste_des_types_de_requetes[type_requete]=false;
            if(document.getElementById( 'reference_requete_' + type_requete ).value === ''){
                tous_remplis=false;
            }else{
                this.#liste_des_types_de_requetes[type_requete]=true;
            }
        }
        if(this.#liste_des_types_de_requetes.liste_ecran === true){
            document.getElementById( 'gererer_le_js_bdd1' ).style.visibility='visible';
        }else{
            if(document.getElementById( 'pour_sous_liste_uniquement' ).checked === true
                   && document.getElementById( 'est_une_grandeur' ).checked === true
            ){
                document.getElementById( 'gererer_le_js_bdd1' ).style.visibility='visible';
            }else{
                document.getElementById( 'gererer_le_js_bdd1' ).style.visibility='hidden';
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    enrichir_table_de_base( mat2 , j , chi_id_basedd , nom_de_la_table ){
        let l02=mat2.length;
        let oout={"champs" : {} ,"ordre_des_champs" : [] ,"meta" : {}};
        let les_dependances=[];
        for( let k=j + 1 ; k < l02 ; k=mat2[k][12] ){
            if(mat2[k][2] === 'f' && mat2[k][1] === 'meta'){
                for( let l=k + 1 ; l < l02 ; l=mat2[l][12] ){
                    if(mat2[l][2] === 'f' && mat2[l][8] === 1 && mat2[l + 1][2] === 'c'){
                        oout.meta[mat2[l][1]]=mat2[l + 1][1];
                    }
                }
            }
        }
        for( let l=j + 1 ; l < l02 ; l=mat2[l][12] ){
            if(mat2[l][1] === 'champs'){
                let position_du_champ_dans_la_table=0;
                for( let m=l + 1 ; m < l02 ; m=mat2[m][12] ){
                    if(mat2[m][1] === 'champ'){
                        var nom_du_champ='';
                        var chi_id_parametre=0;
                        for( let n=m + 1 ; n < l02 ; n=mat2[n][12] ){
                            if(mat2[n][1] === 'nom_du_champ' && mat2[n][2] === 'f' && mat2[n][8] === 1){
                                nom_du_champ=mat2[n + 1][1];
                                position_du_champ_dans_la_table++;
                                oout.champs[nom_du_champ]={"nom_du_champ" : nom_du_champ ,"meta" : {} ,"position_du_champ_dans_la_table" : position_du_champ_dans_la_table};
                            }else if(mat2[n][1] === 'meta' && mat2[n][2] === 'f'){
                                for( let o=n + 1 ; o < l02 ; o=mat2[o][12] ){
                                    if(mat2[o][1] === 'chi_id_parametre' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                        chi_id_parametre=parseInt( mat2[o + 1][1] , 10 );
                                    }
                                }
                            }
                        }
                        if(nom_du_champ !== ''){
                            oout.ordre_des_champs.push( nom_du_champ );
                            oout.champs[nom_du_champ]['non_nulle']=false;
                            for( let n=m + 1 ; n < l02 ; n=mat2[n][12] ){
                                if(mat2[n][1] === 'type'){
                                    oout.champs[nom_du_champ]['type_du_champ']=mat2[n + 1][1];
                                }else if(mat2[n][1] === 'primary_key'){
                                    oout.champs[nom_du_champ]['primary_key']=true;
                                }else if(mat2[n][1] === 'non_nulle'){
                                    oout.champs[nom_du_champ]['non_nulle']=true;
                                }else if(mat2[n][1] === 'espece_du_champ'){
                                    oout.champs[nom_du_champ]['espece_du_champ']=mat2[n + 1][1];
                                    oout.champs[nom_du_champ]['type_du_champ']=mat2[n + 1][1];
                                }else if(mat2[n][1] === 'references'){
                                    if(mat2[n][8] === 2){
                                        oout.champs[nom_du_champ]['table_mere']=mat2[n + 1][1];
                                        oout.champs[nom_du_champ]['champ_pere']=mat2[n + 2][1];
                                        oout.champs[nom_du_champ]['base_mere']=chi_id_basedd;
                                        let trouve=false;
                                        for(let p in les_dependances){
                                            if(les_dependances[p].base_mere === chi_id_basedd
                                                   && les_dependances[p].table_mere === mat2[n + 1][1]
                                                   && les_dependances[p].champ_pere === mat2[n + 2][1]
                                                   && les_dependances[p].base_fille === chi_id_basedd
                                                   && les_dependances[p].table_fille === nom_de_la_table
                                                   && les_dependances[p].champ_fils === nom_du_champ
                                            ){
                                                trouve=true;
                                                break;
                                            }
                                        }
                                        if(trouve === false){
                                            /*#
                                              if('fld_type_sequence' === nom_du_champ){
                                                  debugger
                                              }
                                            */
                                            les_dependances.push( {
                                                    "base_mere" : chi_id_basedd ,
                                                    "table_mere" : mat2[n + 1][1] ,
                                                    "champ_pere" : mat2[n + 2][1] ,
                                                    "base_fille" : chi_id_basedd ,
                                                    "table_fille" : nom_de_la_table ,
                                                    "champ_fils" : nom_du_champ ,
                                                    "chi_id_parametre" : chi_id_parametre
                                                } );
                                        }
                                    }else{
                                        debugger;
                                    }
                                }else if(mat2[n][1] === 'longueur_du_champ' && mat2[n][8] === 1 && mat2[n + 1][2] === 'c'){
                                    if(this.__ig1.est_entier_positif( mat2[n + 1][1] )){
                                        oout.champs[nom_du_champ]['longueur_du_champ']=parseInt( mat2[n + 1][1] , 10 );
                                    }else{
                                        oout.champs[nom_du_champ]['longueur_du_champ']=mat2[n + 1][1];
                                    }
                                }else if(mat2[n][1] === 'longueur_du_champ' && mat2[n][8] === 2 && mat2[n + 1][2] === 'c' && mat2[n + 2][2] === 'c'){
                                    oout.champs[nom_du_champ]['longueur_du_champ']=mat2[n + 1][1] + ',' + mat2[n + 2][1];
                                }else if(mat2[n][1] === 'a_une_valeur_par_defaut' && mat2[n][8] === 1 && mat2[n + 1][2] === 'c'){
                                    oout.champs[nom_du_champ]['a_une_valeur_par_defaut']=parseInt( mat2[n + 1][1] , 10 );
                                }else if(mat2[n][1] === 'valeur_par_defaut' && mat2[n][8] === 1 && mat2[n + 1][2] === 'c'){
                                    oout.champs[nom_du_champ]['valeur_par_defaut']=mat2[n + 1][1];
                                }else if(mat2[n][1] === 'la_valeur_par_defaut_est_caractere' && mat2[n][8] === 1 && mat2[n + 1][2] === 'c'){
                                    oout.champs[nom_du_champ]['la_valeur_par_defaut_est_caractere']=parseInt( mat2[n + 1][1] , 10 );
                                }else if(mat2[n][1] === 'nom_du_champ' && mat2[n][8] === 1 && mat2[n + 1][2] === 'c'){
                                    /*
                                      déjà fait
                                    */
                                }else if(mat2[n][1] === 'meta' && mat2[n][2] === 'f'){
                                    for( let o=n + 1 ; o < l02 ; o=mat2[o][12] ){
                                        if(mat2[o][1] === 'genre' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            oout.champs[nom_du_champ]['genre_numerique_du_champ']=parseInt( mat2[o + 1][1] , 10 );
                                            let aa=null;
                                            oout.champs[nom_du_champ]['genre_objet_du_champ']=this.__ig1.__liste_des_genres[mat2[o + 1][1]];
                                        }else if(mat2[o][1] === 'reference_externe' && mat2[o][2] === 'f' && mat2[o][8] === 3){
                                            oout.champs[nom_du_champ].meta[mat2[o][1] + '_base']=mat2[o + 1][1];
                                            oout.champs[nom_du_champ].meta[mat2[o][1] + '_table']=mat2[o + 2][1];
                                            oout.champs[nom_du_champ].meta[mat2[o][1] + '_champ']=mat2[o + 3][1];
                                            oout.champs[nom_du_champ]['base_mere']=mat2[o + 1][1];
                                            oout.champs[nom_du_champ]['table_mere']=mat2[o + 2][1];
                                            oout.champs[nom_du_champ]['champ_pere']=mat2[o + 3][1];
                                            let trouve=false;
                                            for(let p in les_dependances){
                                                if(les_dependances[p].base_mere === parseInt( mat2[o + 1][1] , 10 )
                                                       && les_dependances[p].table_mere === mat2[o + 2][1]
                                                       && les_dependances[p].champ_pere === mat2[o + 3][1]
                                                       && les_dependances[p].base_fille === chi_id_basedd
                                                       && les_dependances[p].table_fille === nom_de_la_table
                                                       && les_dependances[p].champ_fils === nom_du_champ
                                                ){
                                                    trouve=true;
                                                    break;
                                                }
                                            }
                                            if(trouve === false){
                                                les_dependances.push( {
                                                        "base_mere" : parseInt( mat2[o + 1][1] , 10 ) ,
                                                        "table_mere" : mat2[o + 2][1] ,
                                                        "champ_pere" : mat2[o + 3][1] ,
                                                        "base_fille" : chi_id_basedd ,
                                                        "table_fille" : nom_de_la_table ,
                                                        "champ_fils" : nom_du_champ ,
                                                        "chi_id_parametre" : chi_id_parametre
                                                    } );
                                            }
                                        }else if(mat2[o][1] === 'typologie' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            oout.champs[nom_du_champ].meta['typologie']=mat2[o + 1][1];
                                        }else if(mat2[o][1] === 'chi_id_parametre' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            oout.champs[nom_du_champ].meta['chi_id_parametre']=parseInt( mat2[o + 1][1] , 10 );
                                        }else if(mat2[o][1] === 'est_libelle_lien' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            oout.champs[nom_du_champ].meta['est_libelle_lien']=parseInt( mat2[o + 1][1] , 10 );
                                        }else if(mat2[o][1] === 'longueur_du_champ' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            if(this.__ig1.est_entier_positif( mat2[o + 1][1] )){
                                                oout.champs[nom_du_champ]['longueur_du_champ']=parseInt( mat2[o + 1][1] , 10 );
                                            }else{
                                                oout.champs[nom_du_champ]['longueur_du_champ']=mat2[o + 1][1];
                                            }
                                        }else if(mat2[o][1] === 'longueur_du_champ' && mat2[o][8] === 2 && mat2[o + 1][2] === 'c' && mat2[o + 2][2] === 'c'){
                                            oout.champs[nom_du_champ]['longueur_du_champ']=mat2[o + 1][1] + ',' + mat2[o + 2][1];
                                        }else if(mat2[o][1] === 'cht_fonction_init' && mat2[o][2] === 'f'){
                                            let objfi=this.__ig1.__rev1.m2t( mat2 , o );
                                            if(objfi.__xst === __xsu){
                                                oout.champs[nom_du_champ]['cht_fonction_init']=objfi.__xva;
                                            }else{
                                                return({"__xst" : __xer ,"__xme" : ' erreur cht_fonction_init ' + this.__ig1.nl2()});
                                            }
                                        }else if(mat2[o][1] === 'suggestion_du_champ' && mat2[o][2] === 'f'){
                                            let objfi=this.__ig1.__rev1.m2t( mat2 , o );
                                            if(objfi.__xst === __xsu){
                                                oout.champs[nom_du_champ].meta['suggestion_du_champ']=objfi.__xva;
                                            }else{
                                                return({"__xst" : __xer ,"__xme" : ' erreur suggestion_du_champ ' + this.__ig1.nl2()});
                                            }
                                        }else if(mat2[o][1] === 'description_du_champ' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            if(mat2[o + 1][4] === 1){
                                                /* simples quotes */
                                                oout.champs[nom_du_champ].meta[mat2[o][1]]=mat2[o + 1][1].replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /¶CR¶/g , '' ).replace( /¶CRLF¶/g , '<br />' ).replace( /¶LF¶/g , '<br />' );
                                            }else{
                                                debugger;
                                                oout.champs[nom_du_champ].meta[mat2[o][1]]=mat2[o + 1][1];
                                            }
                                        }else if(mat2[o][1] === 'libelle_du_champ' && mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                            /*
                                              if('chx_autorisation_menu' === nom_du_champ){
                                              debugger
                                              }
                                            */
                                            if(mat2[o + 1][4] === 1){
                                                /* simples quotes */
                                                oout.champs[nom_du_champ].meta[mat2[o][1]]=mat2[o + 1][1].replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /¶CR¶/g , '' ).replace( /¶CRLF¶/g , '<br />' ).replace( /¶LF¶/g , '<br />' );
                                            }else{
                                                debugger;
                                                oout.champs[nom_du_champ].meta[mat2[o][1]]=mat2[o + 1][1];
                                            }
                                        }else if(mat2[o][1] === 'cht_fonction_tstchp' && mat2[o][2] === 'f'){
                                            let objfi=this.__ig1.__rev1.m2t( mat2 , o );
                                            if(objfi.__xst === __xsu){
                                                oout.champs[nom_du_champ]['cht_fonction_tstchp']=objfi.__xva;
                                            }else{
                                                return({"__xst" : __xer ,"__xme" : ' erreur cht_fonction_tstchp ' + this.__ig1.nl2()});
                                            }
                                        }else{
                                            if(mat2[o][2] === 'f' && mat2[o][8] === 1 && mat2[o + 1][2] === 'c'){
                                                oout.champs[nom_du_champ].meta[mat2[o][1]]=mat2[o + 1][1];
                                            }else{
                                                console.log( '%c meta "' + mat2[o][1] + '" non pris en compte pour le champ "' + nom_de_la_table + '/' + nom_du_champ + '"' , 'background:yellow;color:red;' );
                                            }
                                        }
                                    }
                                }else{
                                    console.log( '%ctab2[n][1]=' + mat2[n][1] , 'background:red;' );
                                }
                            }
                        }
                    }
                }
            }
        }
        return({"oout" : oout ,"les_dependances" : les_dependances});
    }
    /*
      =============================================================================================================
    */
    enrichir_objet_base( mat2 , chi_id_basedd ){
        let l02=mat2.length;
        /*
          permet de remplir this.#obj_bdd
        */
        this.#obj_bdd={};
        this.#obj_table={};
        this.#dependances={};
        this.#dependances[chi_id_basedd]=[];
        for( let j=1 ; j < l02 ; j=mat2[j][12] ){
            if(mat2[j][2] === 'f' && mat2[j][1] === 'créer_table'){
                let nom_de_la_table='';
                for( let k=j + 1 ; k < l02 ; k=mat2[k][12] ){
                    if(mat2[k][2] === 'f' && mat2[k][1] === 'nom_de_la_table' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                        nom_de_la_table=mat2[k + 1][1];
                    }
                }
                /*#
                  if(nom_de_la_table === 'tbl_modeles'){
                      debugger
                  }
                */
                if(nom_de_la_table !== ''){
                    this.#obj_bdd[nom_de_la_table]={
                         /*  */
                        "champs" : {} ,
                        "ordre_des_champs" : [] ,
                        "meta" : {}
                    };
                    let obj_out=this.enrichir_table_de_base( mat2 , j , chi_id_basedd , nom_de_la_table );
                    this.#obj_bdd[nom_de_la_table]=obj_out.oout;
                    for(let k in obj_out.les_dependances){
                        let trouve=false;
                        for(let l in this.#dependances[chi_id_basedd]){
                            if(obj_out.les_dependances.table_mere === this.#dependances[chi_id_basedd][l].table_mere
                                   && obj_out.les_dependances.table_fille === this.#dependances[chi_id_basedd][l].table_fille
                                   && obj_out.les_dependances.champ_pere === this.#dependances[chi_id_basedd][l].champ_pere
                                   && obj_out.les_dependances.champ_fils === this.#dependances[chi_id_basedd][l].champ_fils
                                   && obj_out.les_dependances.base_fille === this.#dependances[chi_id_basedd][l].base_fille
                                   && obj_out.les_dependances.base_mere === this.#dependances[chi_id_basedd][l].base_mere
                            ){
                                trouve=true;
                                break;
                            }
                        }
                        if(trouve === false){
                            this.#dependances[chi_id_basedd].push( obj_out.les_dependances[k] );
                        }
                    }
                }else{
                    debugger;
                }
            }
        }
        /* console.log( 'this.#obj_bdd=' , this.#obj_bdd ); */
        /* console.log( 'this.#dependances=' , this.#dependances ); */
    }
    /*
      =============================================================================================================
    */
    agrandir_la_zone_req( mat , d ){
        const l01=mat.length;
        let zone='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                zone=mat[i + 1][1];
                document.getElementById( mat[i + 1][1] ).style.maxHeight='';
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    retrecir_la_zone_req( mat , d ){
        const l01=mat.length;
        let zone='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                zone=mat[i + 1][1];
                document.getElementById( mat[i + 1][1] ).style.maxHeight='5em';
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    integrer_un_source_genere_dans_la_table_source( mat , d ){
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    bouton_integrer_ce_source_genere_dans_la_table_source( mat , d ){
        let cible_source='';
        const l01=mat.length;
        let zone='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'cible_source' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                cible_source=mat[i + 1][1];
            }
        }
        let nom_du_source=this.#nom_de_la_classe_générée2 + cible_source;
        /* if(confirm( 'intégrer ' + nom_du_source )){ */
        let cht_genere_source='';
        if(cible_source === '_c.js'){
            cht_genere_source=document.getElementById( 'JS_client2' ).value;
        }else if(cible_source === '_s.js'){
            cht_genere_source=document.getElementById( 'serveur_js2' ).value;
        }
        let obj={
            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(integrer_un_source_genere_dans_la_table_source())))' ,
            "__xva" : {
                 /*  */
                "cht_genere_source" : cht_genere_source ,
                "nom_du_source" : nom_du_source
            }
        };
        this.__ig1.envoyer_un_colis_au_worker( obj );
        /* } */
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    charger_base1( chi_id_basedd , nom_de_la_table , indice_de_la_classe ){
        this.#mat=this.#les_bases[chi_id_basedd];
        this.enrichir_objet_base( this.#mat.matrice , chi_id_basedd );
        this.#nom_de_la_table=nom_de_la_table;
        this.#obj_table=this.#obj_bdd[this.#nom_de_la_table];
        let o1='';
        o1+='<div class="yy_conteneur_txtara">';
        o1+='<table>';
        for(let type_requete in this.#liste_des_types_de_requetes){
            o1+='<tr>';
            o1+='<td>';
            /* style="width:30%;" */
            var cmd='m1(n1(' + this.moi + '),f1(selectionner_une_requete(zone_select(reference_requete_' + type_requete + '),zone_pre(libelle_de_la_requete_' + type_requete + '))))';
            o1+=type_requete + ' : <br />';
            o1+='<select id="reference_requete_' + type_requete + '" rev_change1="' + cmd + '">';
            o1+='<option value="">indéfini</option>';
            for(let i in this.__ig1.__liste_des_sql){
                if(type_requete === 'select' || type_requete === 'liste_ecran'){
                    if(this.__ig1.__liste_des_sql[i].cht_sql_requete === null){
                        this.__ig1.ajoute_message( {"__xst" : __xif ,"__xme" : 'La requête ' + i + ' a un champ sql vide' + this.__ig1.__rev1.nl2()} );
                        this.__ig1.affiche_les_messages();
                    }else{
                        if(this.__ig1.__liste_des_sql[i].cht_sql_requete.indexOf( this.#nom_de_la_table + ' T0' ) >= 0
                               && this.__ig1.__liste_des_sql[i].chp_type_requete === type_requete
                               && this.__ig1.__liste_des_sql[i].che_est_souche_requete === 1
                               && this.__ig1.__liste_des_sql[i].chp_table_reference_requete === this.#nom_de_la_table
                        ){
                            o1+='<option value="' + i + '">' + i + '</option>';
                        }else{
                            let nom_temporaire=this.#nom_de_la_table + '_fts';
                            if(this.__ig1.__liste_des_sql[i].cht_sql_requete.indexOf( nom_temporaire + ' T0' ) >= 0
                                   && this.__ig1.__liste_des_sql[i].chp_type_requete === type_requete
                                   && this.__ig1.__liste_des_sql[i].che_est_souche_requete === 1
                            ){
                                o1+='<option value="' + i + '">' + i + '</option>';
                            }
                        }
                    }
                }else{
                    if(this.__ig1.__liste_des_sql[i].cht_sql_requete === null){
                        this.__ig1.ajoute_message( {"__xst" : __xif ,"__xme" : 'La requête ' + i + ' a un champ sql vide' + this.__ig1.__rev1.nl2()} );
                        this.__ig1.affiche_les_messages();
                    }else{
                        if(this.__ig1.__liste_des_sql[i].cht_sql_requete.indexOf( this.#nom_de_la_table ) >= 0
                               && this.__ig1.__liste_des_sql[i].chp_type_requete === type_requete
                               && this.__ig1.__liste_des_sql[i].che_est_souche_requete === 1
                               && this.__ig1.__liste_des_sql[i].chp_table_reference_requete === this.#nom_de_la_table
                        ){
                            o1+='<option value="' + i + '">' + i + '</option>';
                        }
                    }
                }
            }
            o1+='</select>';
            o1+=' <div style="display:flex;">';
            o1+=' <button class="yy_b1" rev_clic1="m1(n1(' + this.moi + ')f1(agrandir_la_zone_req(zone(libelle_de_la_requete_' + type_requete + '))))" title="agrandir la zone">' + this.__ig1.les_svg.agrandir + '</button>';
            o1+=' <button class="yy_b1" rev_clic1="m1(n1(' + this.moi + ')f1(retrecir_la_zone_req(zone(libelle_de_la_requete_' + type_requete + '))))" title="retrecir la zone">' + this.__ig1.les_svg.retrecir + '</button>';
            o1+=' <button rev_clic1="m1(n1(' + this.moi + '),f1(aller_a_la_requete(' + type_requete + ')))" data-chi_id_requete="" id="bouton_aller_a_la_requete_' + type_requete + '" style="visibility:hidden;display:inline-block;" class="yy_b1 yy__4">SQL</button>';
            o1+=' </div>';
            o1+='';
            o1+='</td>';
            o1+='<td>';
            /* style="width:70%;" */
            o1+='<pre id="libelle_de_la_requete_' + type_requete + '" style="max-height:5em;max-width:80vw;"></pre>';
            o1+='</td>';
            o1+='</tr>';
        }
        o1+='</table>';
        o1+='</div>';
        /*  */
        o1+='<label for="pour_sous_liste_uniquement" style="border:1px black solid;padding:1px;" title="pour sous liste uniquement">';
        o1+='  sous liste ! : ';
        o1+=' <input id="pour_sous_liste_uniquement" type="checkbox" />';
        o1+='</label>';
        /*  */
        o1+='<label for="masquer_le_bouton_ajouter_et_retour" style="border:1px black solid;padding:1px;" title="masquer le bouton &quot;ajouter et retour&quot;">';
        o1+=' <div class="yy_svg0">' + this.__ig1.les_svg.masquer + '</div> a &amp; r : ';
        o1+=' <input id="masquer_le_bouton_ajouter_et_retour" type="checkbox" />';
        o1+='</label>';
        /*  */
        o1+='<label for="masquer_le_bouton_ajouter_seulement" style="border:1px black solid;padding:1px;" title="masquer le bouton &quot;ajouter&quot;">';
        o1+=' <div class="yy_svg0">' + this.__ig1.les_svg.masquer + '</div> a : ';
        o1+=' <input id="masquer_le_bouton_ajouter_seulement" type="checkbox" />';
        o1+='</label>';
        /*  */
        o1+='<label for="masquer_le_bouton_modifier_et_retour" style="border:1px black solid;padding:1px;" title="masquer le bouton &quot;modifier et retour&quot;">';
        o1+=' <div class="yy_svg0">' + this.__ig1.les_svg.masquer + '</div> m &amp; r : ';
        o1+=' <input id="masquer_le_bouton_modifier_et_retour" type="checkbox" />';
        o1+='</label>';
        /*  */
        o1+='<label for="masquer_le_bouton_modifier1" style="border:1px black solid;padding:1px;" title="masquer le bouton &quot;modifier seulement&quot;">';
        o1+=' <div class="yy_svg0">' + this.__ig1.les_svg.masquer + '</div> m s : ';
        o1+=' <input id="masquer_le_bouton_modifier1" type="checkbox" />';
        o1+='</label>';
        o1+='<label for="sans_bouton_dupliquer1" style="border:1px black solid;padding:1px;" title="sans bouton dupliquer">';
        o1+=' <div class="yy_svg0">' + this.__ig1.les_svg.masquer + '</div> sbd : ';
        o1+=' <input id="sans_bouton_dupliquer1" type="checkbox" />';
        o1+='</label>';
        /*  */
        o1+='<label for="est_une_grandeur" style="border:1px black solid;padding:1px;" title="est une grandeur">';
        o1+=' ? grandeur : ';
        o1+=' <input id="est_une_grandeur" type="checkbox" />';
        o1+='</label>';
        /*  */
        /*
          o1+='<label for="sans_sous_liste2" style="border:1px black solid;padding:1px;" title="sans sous_liste2">';
          o1+=' ? ssl2 : ';
          o1+=' <input id="sans_sous_liste2" type="checkbox" />';
          o1+='</label>';
        */
        /*  */
        o1+='<label for="puiser_avec" style="border:1px black solid;padding:1px;">';
        o1+=' puiser_avec : ';
        o1+=' <select id="puiser_avec" >';
        o1+='  <option valus="2" selected>2</option>';
        o1+='  <option valus="4">4</option>';
        o1+='  <option valus="6">6</option>';
        o1+='  <option valus="8">8</option>';
        o1+='  <option valus="10">10</option>';
        o1+=' </select>';
        o1+='</label>';
        /*  */
        let cmd1='m1(n1(' + this.moi + '),f1(recupere_elements_pour_générer_les_programmes1_clic()))';
        o1+='<button id="gererer_le_js_bdd1" rev_clic1="' + cmd1 + '" style="visibility:hidden;" class="yy_b1 yy__1">générer les programmes</button>';
        /*
        */
        o1+='<div class="yy_conteneur_txtara">';
        o1+='   <div>';
        o1+='      clt2:';
        o1+=this.__ig1.__fnt1.boutons_edition1( 'JS_client2' );
        /*  */
        o1+='<label for="avec_page_voir1" style="border:1px black solid;padding:1px;" title="avec page voir1">';
        o1+=' ? apv1 : ';
        o1+=' <input id="avec_page_voir1" type="checkbox" />';
        o1+='</label>';
        /*  */
        o1+='<label for="avec_creer_et_dupliquer1" style="border:1px black solid;padding:1px;" title="avec creer et dupliquer1">';
        o1+=' ? aced1 : ';
        o1+=' <input id="avec_creer_et_dupliquer1" type="checkbox" />';
        o1+='</label>';
        /*  */
        /*  */
        if(this.__ig1.chi_id_projet > 2){
            o1+='      <button id="vv_integrer_dans_les_sources_client1" class="yy_b1 yy__0"';
            o1+=' rev_clic1="m1(n1(' + this.moi + '),f1(bouton_integrer_ce_source_genere_dans_la_table_source(cible_source(\'_c.js\'))))';
            o1+='">integrer dans tbl_source</button>';
            /*  */
        }
        o1+='   </div>';
        o1+='   <textarea data-editeur1="source_editeur1" id="JS_client2" rows="15" cols="50" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>';
        o1+='</div>';
        /*
        */
        o1+='<div class="yy_conteneur_txtara">';
        o1+=' <div>';
        o1+='  srv2: ';
        o1+=this.__ig1.__fnt1.boutons_edition1( 'serveur_js2' );
        /*  */
        if(this.__ig1.chi_id_projet > 2){
            o1+='      <button  id="vv_integrer_dans_les_sources_serveur2" class="yy_b1 yy__0"';
            o1+=' rev_clic1="m1(n1(' + this.moi + '),f1(bouton_integrer_ce_source_genere_dans_la_table_source(cible_source(\'_s.js\'))))';
            o1+='">integrer dans tbl_source</button>';
        }
        o1+=' </div>';
        o1+=' <textarea  data-editeur1="source_editeur1" id="serveur_js2" rows="15" cols="50" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>';
        o1+='</div>';
        let contenu_generer_le_programme=document.getElementById( 'contenu_generer_le_programme' );
        contenu_generer_le_programme.innerHTML=o1;
        setTimeout( () => {
                this.pre_selectionner( this );
        } , 250 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_un_indice_classe( mat , d ){
        document.getElementById( 'contenu_generer_le_programme' ).innerHTML='';
        let zone_select='';
        const l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone_select' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                zone_select=mat[i + 1][1];
            }
        }
        if(zone_select !== ''){
            let chi_id_basedd=parseInt( document.getElementById( 'vv_les_bases' ).value );
            let nom_de_la_table=document.getElementById( 'vv_les_tables' ).value;
            if(nom_de_la_table !== ''){
                let indice_de_la_classe=document.getElementById( 'vv_indice_de_la_classe' ).value;
                if(indice_de_la_classe !== ''){
                    let le_hash='';
                    le_hash+='m1(n1(x_ecran_generer_programmes1),f1(entree_module(';
                    le_hash+=' chi_id_basedd(' + chi_id_basedd + '),';
                    le_hash+=' nom_de_la_table(\'' + this.__ig1.fi1( nom_de_la_table ) + '\')';
                    le_hash+=' indice_de_la_classe(' + this.__ig1.fi1( indice_de_la_classe ) + ')';
                    le_hash+=')))';
                    /*
                      on annule le 
                    */
                    this.__ig1.date_derniere_navigation=performance.now();
                    window.location.hash=le_hash;
                    this.charger_base1( chi_id_basedd , nom_de_la_table , parseInt( indice_de_la_classe , 10 ) );
                }else{
                    this.__ig1.date_derniere_navigation=performance.now();
                    window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '),nom_de_la_table(\'' + this.__ig1.fi1( nom_de_la_table ) + '\'))))';
                }
            }else{
                this.__ig1.date_derniere_navigation=performance.now();
                window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '))))';
            }
        }else{
            this.__ig1.date_derniere_navigation=performance.now();
            window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '))))';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_une_table( mat , d ){
        document.getElementById( 'contenu_generer_le_programme' ).innerHTML='';
        let zone_select='';
        const l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone_select' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                zone_select=mat[i + 1][1];
            }
        }
        if(zone_select !== ''){
            let chi_id_basedd=parseInt( document.getElementById( 'vv_les_bases' ).value );
            let nom_de_la_table=document.getElementById( 'vv_les_tables' ).value;
            if(nom_de_la_table !== ''){
                this.__ig1.date_derniere_navigation=performance.now();
                window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '),nom_de_la_table(\'' + this.__ig1.fi1( nom_de_la_table ) + '\'))))';
                let o1='';
                o1+='<option id="option_indice_de_la_classe_0" value="">indice</option>';
                for( let i=1 ; i < 10 ; i++ ){
                    o1+='<option id="option_indice_de_la_classe_' + i + '" value="' + i + '">' + i + '</option>';
                }
                document.getElementById( 'vv_indice_de_la_classe' ).innerHTML=o1;
            }else{
                document.getElementById( 'vv_indice_de_la_classe' ).innerHTML='';
                this.__ig1.date_derniere_navigation=performance.now();
                window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '))))';
            }
        }else{
            document.getElementById( 'vv_indice_de_la_classe' ).innerHTML='';
            this.__ig1.date_derniere_navigation=performance.now();
            window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '))))';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_une_base( mat , d ){
        /* debugger */
        document.getElementById( 'contenu_generer_le_programme' ).innerHTML='';
        let zone_select='';
        const l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone_select' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                zone_select=mat[i + 1][1];
            }
        }
        let o1='';
        o1+='<option  value="" selected>sélectionnez une table </option>';
        if(zone_select !== ''){
            let chi_id_basedd=parseInt( document.getElementById( zone_select ).value );
            if(chi_id_basedd > 0){
                this.__ig1.date_derniere_navigation=performance.now();
                window.location.hash='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '))))';
                for(let j in this.#les_bases[chi_id_basedd].tables){
                    o1+='<option id="option_table_' + this.#les_bases[chi_id_basedd].tables[j] + '" value="' + this.#les_bases[chi_id_basedd].tables[j] + '" >' + this.#les_bases[chi_id_basedd].tables[j] + '</option>';
                }
            }
        }
        document.getElementById( 'vv_les_tables' ).innerHTML=o1;
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    recuperer_zone_travail_pour_les_bases2( mat , d , le_colis1=null ){
        let chi_id_basedd=0;
        let nom_de_la_table='';
        let indice_de_la_classe=0;
        const l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'chi_id_basedd' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                chi_id_basedd=parseInt( mat[i + 1][1] );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'indice_de_la_classe' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                indice_de_la_classe=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#les_bases={};
        let o1='';
        o1+='base : ';
        o1+='<select id="vv_les_bases" rev_change1="m1(n1(' + this.moi + '),f1(selectionner_une_base(zone_select(vv_les_bases))))">';
        o1+='<option  value="0" ' + (0 === chi_id_basedd ? ( ' selected ' ) : ( '' )) + '>base</option>';
        this.chi_id_projet=le_colis1.chi_id_projet;
        for(let i in le_colis1.__xva.les_bases_du_projet){
            if(le_colis1.__xva.les_bases_du_projet[i]['T0_chp_rev_travail_basedd'] === null){
            }else{
                o1+='<option ';
                o1+=' value="' + le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd'] + '" ';
                o1+=' id="option_base_"';
                o1+=le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd'];
                o1+='"';
                if(le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd'] === chi_id_basedd){
                    o1+=' selected ';
                }
                o1+='>' + le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd'] + '</option>';
                this.#les_bases[le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd']]={"matrice" : null ,"tables" : []};
                var obj1=this.__ig1.__rev1.rev_tm( le_colis1.__xva.les_bases_du_projet[i]['T0_chp_rev_travail_basedd'] );
                if(obj1.__xst === __xsu){
                    this.#les_bases[le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd']].matrice=obj1.__xva;
                    let mat2=obj1.__xva;
                    let l02=mat2.length;
                    for( let j=1 ; j < l02 ; j=mat2[j][12] ){
                        if(mat2[j][1] === 'créer_table'){
                            for( let k=j + 1 ; k < l02 ; k=mat2[k][12] ){
                                if(mat2[k][1] === 'nom_de_la_table' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                                    this.#les_bases[le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd']].tables.push( mat2[k + 1][1] );
                                }
                            }
                        }
                    }
                }else{
                    this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2()} );
                    /* this.__ig1.remplis_les_messages_et_affiche( '' ); */
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
            }
        }
        o1+='</select>';
        o1+=' , table : ';
        o1+=' <select id="vv_les_tables" rev_change1="m1(n1(' + this.moi + '),f1(selectionner_une_table(zone_select(vv_les_tables))))">';
        o1+='<option  value="" ' + ('' === nom_de_la_table ? ( ' selected ' ) : ( '' )) + '>table</option>';
        if(chi_id_basedd > 0){
            for(let j in this.#les_bases[chi_id_basedd].tables){
                o1+='<option ';
                o1+=' id="option_table_"';
                o1+=this.#les_bases[chi_id_basedd].tables[j];
                o1+='"';
                if(nom_de_la_table === this.#les_bases[chi_id_basedd].tables[j]){
                    o1+=' selected ';
                }
                o1+='>' + this.#les_bases[chi_id_basedd].tables[j] + '</option>';
            }
        }
        o1+='</select>';
        o1+=' , indice : ';
        o1+=' <select id="vv_indice_de_la_classe" rev_change1="m1(n1(' + this.moi + '),f1(selectionner_un_indice_classe(zone_select(indice_de_la_classe))))">';
        o1+='<option  value="" ' + ('' === indice_de_la_classe ? ( ' selected ' ) : ( '' )) + '>indice</option>';
        if(nom_de_la_table !== ''){
            for( let j=1 ; j < 10 ; j++ ){
                o1+='<option ';
                o1+=' id="option_indice_de_la_classe_"' + j + '"';
                if(indice_de_la_classe === j){
                    o1+=' selected ';
                }
                o1+='>' + j + '</option>';
            }
        }
        o1+='</select>';
        document.getElementById( 'zone_selection' ).innerHTML=o1;
        if(chi_id_basedd > 0 && nom_de_la_table !== '' && indice_de_la_classe > 0){
            this.charger_base1( chi_id_basedd , nom_de_la_table , indice_de_la_classe );
        }else{
        }
        setTimeout( () => {
                let indice_option_base_courante=document.getElementById( 'vv_les_bases' ).value;
                if(indice_option_base_courante === '0'){
                    console.log( 'ici' );
                    let lst=document.getElementById( 'vv_les_bases' ).getElementsByTagName( 'option' );
                    if(lst.length === 2){
                        document.getElementById( 'vv_les_bases' ).value=lst[1].value;
                        let tt='m1(n1(' + this.moi + '),f1(selectionner_une_base(zone_select(vv_les_bases))))';
                        let mato1=this.__ig1.__rev1.rev_tcm( tt );
                        this.selectionner_une_base( mato1.__xva , 5 );
                    }
                    console.log( 'lst=' , lst );
                }
                /*  */
        } , 50 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    entree_module( mat , d ){
        const l01=mat.length;
        let nom_de_la_table='';
        let chi_id_basedd=0;
        let indice_de_la_classe=0;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'chi_id_basedd' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                chi_id_basedd=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'indice_de_la_classe' && mat[i][8] == 1 && mat[i][2] == 'f' && mat[i + 1][2] == 'c'){
                indice_de_la_classe=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let $o1='';
        $o1+='<h1>générer les programmes </h1>';
        /* sur ' + nom_de_la_table + '(' + chi_id_basedd + ') */
        $o1+='<div id="zone_selection"></div>';
        $o1+='<div id="zone_references_liens_externes"></div>';
        $o1+='<div id="contenu_generer_le_programme"></div>';
        this.__ig1.maj_contenu_principal( $o1 );
        let cmd='';
        cmd+='pm1(m1(n1(' + this.moi + '),f1(recuperer_zone_travail_pour_les_bases2(';
        cmd+=' chi_id_basedd(' + chi_id_basedd + '),';
        cmd+=' indice_de_la_classe(' + indice_de_la_classe + '),';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' nom_du_module2(' + this.moi + '),';
        cmd+='))))';
        let obj={"__xac" : cmd};
        this.__ig1.envoyer_un_colis_au_worker( obj );
        this.__ig1.maj_hash( mat , 0 );
        this.__ig1.maj_title_htm1( 'générer les programmes' );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
}
export{x_ecran_generer_programmes1 as x_ecran_generer_programmes1};