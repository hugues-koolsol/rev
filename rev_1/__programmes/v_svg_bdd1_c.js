/*#  
  voir 
  #dessiner_le_svg
  afficher_resultat_comparaison_base_physique_et_base_virtuelle
  #ajouter_champ_a_arbre
  ancien module_svg_bdd.js ,  classe=module_svg_bdd
  modale_modifier_la_base
  #corrige_meta_table
*/
const __xer=0;
const __xsu=1;
const __xal=2;
const __xif=3;
const __xdv=4;
import {w_rev_vers_sql1} from '/f0?n0=w_rev_vers_sql1_.js';
/* import {_tri_arbre1} from '/f0?n0=_tri_arbre1_c.js'; */
/* pour les fonctions_coherence1 */
import {w_ast_js_vers_rev1} from './f0?n0=w_ast_js_vers_rev1_.js';
import {w_rev_vers_js1} from './f0?n0=w_rev_vers_js1_.js';
import {w_ast_sqliteparseur_vers_rev1} from '/f0?n0=w_ast_sqliteparseur_vers_rev1_.js';
import {w_ast_sql_parseur_cst_vers_rev1} from '/f0?n0=w_ast_sql_parseur_cst_vers_rev1_.js';
class v_svg_bdd1{
    __ig1=null;
    moi='v_svg_bdd1';
    /*
      permet d'utiliser le nom de la variable dans des href="nom_de_la_variable.methode()"  
    */
    /*
      référence de l'élément html "div" contenant le svg
    */
    #div_svg=null;
    /*
      référence de l'élément html "svg"
    */
    #svg_dessin=null;
    /*
      taille de la bordure des boites
    */
    #taille_bordure=0;
    /*
      sert pour le zoom
    */
    #_dssvg={"zoom1" : 1 ,"viewBoxInit" : [] ,"parametres" : {"rayonReference" : 16}};
    #id_svg_de_la_base_en_cours=-1;
    #id_bdd_de_la_base_en_cours=0;
    /* arbre des bases : #arbre{id_de_la_base:{arbre_svg:{id:id,id_parent:id_parent,type_element:type_element,proprietes:{x:y}}}} */
    #arbre={};
    #hauteur_du_svg=0;
    #largeur_du_svg=0;
    #souris_element_a_deplacer='';
    #souris_init_objet={"x" : 0 ,"y" : 0 ,"elem_bouge" : null ,"param_bouge" : {}};
    #svg_tableaux_des_references_amont_aval={};
    #svg_souris_delta_x=0;
    #svg_souris_delta_y=0;
    #propriete_pour_deplacement_x='pageX';
    #propriete_pour_deplacement_y='pageY';
    #debut_de_click=0;
    #hauteur_de_boite=20;
    #hauteur_de_boite_affichage=30;
    #objet_conversion_ast_js_vers_rev=null;
    #objet_conversion_rev_vers_js=null;
    _tri_arbre1=null;
    #liste_des_meta_table=[
        /*  */
        {
                "nom_du_meta_table" : 'est_table_virtuelle' ,
                "exemple" : '' ,
                "zone_html2" : 'un_zero' ,
                "valeur_normale_pour_meta" : 0 ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false
            },
        {
                "nom_du_meta_table" : 'contient_televersement' ,
                "exemple" : '' ,
                "zone_html2" : 'un_zero' ,
                "valeur_normale_pour_meta" : 0 ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false
            },
        {
                "nom_du_meta_table" : 'rang_de_la_table' ,
                "exemple" : '0,1,2' ,
                "zone_html2" : 'text' ,
                "valeur_normale_pour_meta" : 0 ,
                "valeur_brut_pour_meta" : 0 ,
                "doit_etre_dans_meta" : true ,
                "lng" : 4
            },
        {
                "nom_du_meta_table" : 'permet_la_gestion_de' ,
                "exemple" : '"cheval"' ,
                "zone_html2" : 'text' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : true ,
                "lng" : 16
            },
        {
                "nom_du_meta_table" : 'distinction_pour_liste' ,
                "exemple" : '"liste des chevaux"' ,
                "zone_html2" : 'text' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : true ,
                "lng" : 16
            },
        {
                "nom_du_meta_table" : 'distinction_pour_isad' ,
                "exemple" : '"d\'un cheval,d\'une ..."' ,
                "zone_html2" : 'text' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : true ,
                "lng" : 16
            },
        {
                "nom_du_meta_table" : 'default_charset' ,
                "exemple" : '"utf8mb4"' ,
                "zone_html2" : 'text' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false ,
                "lng" : 8
            },
        {
                "nom_du_meta_table" : 'collate' ,
                "exemple" : '"utf8mb4_unicode_ci"' ,
                "zone_html2" : 'text' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false ,
                "lng" : 8
            },
        {
                "nom_du_meta_table" : 'fonctions_spéciales1' ,
                "exemple" : '"ne_pas_supprimer_id_un(1),ne_pas_modifier(0)"' ,
                "zone_html2" : 'textarea' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false
            },
        {
                "nom_du_meta_table" : 'fonctions_coherence1' ,
                "exemple" : 'if((tup.chp_espece_genre || tup.che_longueur_genre) && tup.chp_espece_genre === \'VARCHAR\' && tup.che_longueur_genre === null){\n    throw new Error( \'une longueur doit être indiquée pour le l\\\'espèce VARCHAR \' );\n}' ,
                "zone_html2" : 'textarea' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false
            },
        {
                "nom_du_meta_table" : 'fonctions_coherence_sql1' ,
                "exemple" : '(\n fld_type_prestation = \'JOURNALIERE\' AND (\n    fld_qte_prestation IS NOT NULL AND (\n             fld_qte_prestation = 0    OR fld_qte_prestation = 0.25\n        OR fld_qte_prestation = 0.5 OR fld_qte_prestation = 0.75 OR fld_qte_prestation = 1\n    )\n  )\n)\nOR fld_type_prestation = \'AUTRE\'' ,
                "zone_html2" : 'textarea' ,
                "valeur_normale_pour_meta" : null ,
                "valeur_brut_pour_meta" : null ,
                "doit_etre_dans_meta" : false
            }
    ];
    __m_rev_vers_sql1=null;
    #date_derniere_sauvegarde=performance.now();
    les_bases_du_projet=null;
    tableau_des_bases_tables_champs=[];
    __liste_des_projets=[];
    #parseur_mysql=null;
    #objet_conversion_rev_vers_sql=null;
    couleur_des_liens_grandeur='#d7b80c';
    option_bouton_masquer_liens_grandeur=false;
    /*
      =============================================================================================================
    */
    vv_bouton_masquer_liens_grandeur( mat , d ){
        if(document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).value === '1'){
            document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).value='0';
            this.option_bouton_masquer_liens_grandeur=false;
        }else{
            document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).value='1';
            this.option_bouton_masquer_liens_grandeur=true;
        }
        let lst1=document.getElementById( 'refZnDessin' ).querySelectorAll( '[type_element="reference_croisée"]' );
        for( let i=0 ; i < lst1.length ; i++ ){
            if(lst1[i].getAttribute( 'nom_parent_table' ) && lst1[i].getAttribute( 'nom_parent_table' ) === "tbl_grandeurs"){
                if(this.option_bouton_masquer_liens_grandeur === false){
                    lst1[i].style.stroke=this.couleur_des_liens_grandeur;
                }else{
                    lst1[i].style.stroke='transparent';
                }
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    requete_sur_base0( mat , d ){
        let l01=mat.length;
        let le_sql1='';
        let nom_de_la_table='';
        let nom_du_champ='';
        let id_svg_conteneur_table=0;
        let id_bdd_de_la_base_en_cours=0;
        let utilite='';
        let id_svg_champ_en_cours=0;
        let vv_chi_id_projet=0;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'utilite' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                utilite=mat[i + 1][1];
            }else if(mat[i][1] === 'le_sql1' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                le_sql1=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'vv_chi_id_projet' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                vv_chi_id_projet=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(vv_chi_id_projet === 0){
            vv_chi_id_projet=document.getElementById( 'vv_chi_id_projet' ).value;
        }
        let xac='';
        xac+='pm1(m1(n1(' + this.moi + '),f1(requete_sur_base1(';
        xac+='le_sql1(\'' + le_sql1 + '\'),';
        xac+='id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '),';
        xac+='utilite(dictinct_count),';
        xac+='nom_de_la_table(' + nom_de_la_table + ')';
        xac+='nom_du_champ(' + nom_du_champ + ')';
        xac+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        xac+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
        xac+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
        xac+='))))';
        let obj={"__xac" : xac ,"__xva" : {}};
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    requete_sur_base1( mat , d , le_colis1=null ){
        this.__ig1.fermer_la_sous_fenetre();
        let utilite='';
        let le_sql1='';
        let id_bdd_de_la_base_en_cours=0;
        let nom_de_la_table='';
        let nom_du_champ='';
        let id_svg_conteneur_table=0;
        let id_svg_champ_en_cours=0;
        let l01=mat.length;
        let vv_chi_id_projet=1;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'utilite' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                utilite=mat[i + 1][1];
            }else if(mat[i][1] === 'le_sql1' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                le_sql1=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'vv_chi_id_projet' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                vv_chi_id_projet=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(utilite === ''){
            return({"__xst" : __xer ,"__xme" : 'il manque l\'utilité'});
        }
        let t='';
        t+='<h4>requête sur base</h4>';
        let cumul_libelles='';
        if('dictinct_count' === utilite){
            t+=le_sql1 + '<hr />';
            t+='<table>';
            t+='<tr>';
            t+='<th>comptage/valeur</th>';
            t+='<th>sql ' + (vv_chi_id_projet === 1 ?
                  ( 
                    ''
                  ) : ( 
                    ', <span style="color:red;">projet cible : ' + vv_chi_id_projet
                  )) + '</span></th>';
            t+='<th>select</th>';
            t+='</tr>';
            for(var i in le_colis1.__xva.lignes){
                t+='<tr>';
                /*  */
                t+='<td><b>(' + le_colis1.__xva.lignes[i][1] + ')</b>' + le_colis1.__xva.lignes[i][0] + '</td>';
                if(le_colis1.__xva.lignes[i][0] !== null){
                    if(this.__ig1.est_num( le_colis1.__xva.lignes[i][0] )){
                        cumul_libelles+=',\'' + le_colis1.__xva.lignes[i][0] + '\'';
                    }else{
                        cumul_libelles+=',\'' + le_colis1.__xva.lignes[i][0].replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'';
                    }
                }
                /*  */
                t+='<td>';
                /*  */
                let t0='UPDATE ' + nom_de_la_table + '<br />SET ' + nom_du_champ + ' = \'xxxx' + i + '\'<br />WHERE ' + nom_du_champ + ' = \'' + le_colis1.__xva.lignes[i][0] + '\'';
                t+='<button class="yy_svg1 yy__1" rev_clic1="m1(n1(v_svg_bdd1),f1(page_exécuter_une_requete_sql_directement_sur_la_base(';
                t+='id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ')';
                t+='requete(\'' + t0.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                t+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
                t+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
                t+='nom_du_champ(' + nom_du_champ + ')';
                t+='nom_de_la_table(' + nom_de_la_table + ')';
                t+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
                t+=')))" >' + this.__ig1.les_svg.editer + '</button>';
                t+=t0;
                /*  */
                t+='</td>';
                /*  */
                t+='<td>';
                /*  */
                t0='SELECT * FROM ' + nom_de_la_table + '<br />WHERE ' + nom_du_champ + ' = \'' + le_colis1.__xva.lignes[i][0] + '\'';
                t+='<button class="yy_svg1 yy__1" rev_clic1="m1(n1(v_svg_bdd1),f1(page_exécuter_une_requete_sql_directement_sur_la_base(';
                t+='id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ')';
                t+='requete(\'' + t0.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                t+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
                t+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
                t+='nom_du_champ(' + nom_du_champ + ')';
                t+='nom_de_la_table(' + nom_de_la_table + ')';
                t+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
                t+=')))" >' + this.__ig1.les_svg.editer + '</button>';
                t+=t0;
                /*  */
                t+='</td>';
                /*  */
                t+='</tr>';
            }
            t+='</table>';
        }
        if(cumul_libelles !== ''){
            t+='<textarea rows="3" cols="50">' + this.__ig1.fi2( cumul_libelles.substr( 1 ) ) + '</textarea>';
        }
        if(id_bdd_de_la_base_en_cours > 0
               && nom_de_la_table !== ''
               && nom_du_champ !== ''
               && id_svg_champ_en_cours > 0
               && id_svg_conteneur_table > 0
        ){
            t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(modale_modifier_le_champ(';
            t+='id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ')';
            t+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
            t+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
            t+='nom_du_champ(' + nom_du_champ + ')';
            t+='nom_de_la_table(' + nom_de_la_table + ')';
            t+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
            t+=')))">retour au champ 1 b(' + id_bdd_de_la_base_en_cours + ') ' + nom_de_la_table + '.' + nom_du_champ + '</button>';
        }
        this.__ig1.affiche_sous_fenetre1( t );
        vv_sous_fenetre1.showModal();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    editer_la_base_en_cours( mat , d , le_colis1=null ){
        var cmd='';
        cmd+='   id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')\n';
        let obj1=this.__ig1.__rev1.rev_tm( cmd );
        if(obj1.__xst === __xsu && this.#id_bdd_de_la_base_en_cours > 0){
            return(this.modale_modifier_la_base( obj1.__xva , 0 ));
        }
        return({"__xst" : __xer});
    }
    /*
      =============================================================================================================
    */
    sauvegarder_la_base_en_cours( mat , d , le_colis1=null ){
        let fx='id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')';
        let mat1=this.__ig1.__rev1.t2m( fx );
        if(mat1.__xst === __xsu && this.#id_bdd_de_la_base_en_cours > 0){
            return(this.sauvegarder_la_base( mat1.__xva , 0 ));
        }
        return({"__xst" : __xer});
    }
    /*
      =============================================================================================================
      function constructor
    */
    constructor( mat , d , __ig1 ){
        this.__ig1=__ig1;
        this.__m_rev_vers_sql1=new w_rev_vers_sql1( '__m_rev_vers_sql1' , this.__ig1 );
        this.__ig1.charger_script_dynamique( '/f0?n0=bibliotheques_externes/acorn1_c.js' );
        this.#objet_conversion_ast_js_vers_rev=new w_ast_js_vers_rev1( '#objet_conversion_ast_js_vers_rev' , this.__ig1 );
        this.#objet_conversion_rev_vers_js=new w_rev_vers_js1( '#objet_conversion_rev_vers_js' , this.__ig1 );
        this.#parseur_mysql=new w_ast_sql_parseur_cst_vers_rev1( this.__ig1 );
        this.#objet_conversion_rev_vers_sql=new w_rev_vers_sql1( '#objet_conversion_rev_vers_sql' , this.__ig1 );
        this.__ig1.charger_script_dynamique( '/f0?n0=bibliotheques_externes/sql_parser_cst1_c.js' );
    }
    /*
      =============================================================================================================
    */
    f1( mat , d , le_colis1=null ){
        switch (mat[d][1]){
            case 'compter_le_nombre_d_enregistrements' :
                let aa=document.getElementById( 'vv_sous_fenetre1' );
                aa.scrollTo( {"left" : 0 ,"top" : 0} );
                break;
                
            case 'enregistrer_le_modele_de_la_base' : 
            case 'reconstruire_la_base_a_partir_du_shema_sur_disque' :
                /* les retours du serveur sans traitements à faire */
                this.__ig1.fermer_la_sous_fenetre();
                break;
                
            default:
                return({"__xst" : __xer ,"__xme" : 'dans l\'interface client "' + mat[d][1] + '" n\'est pas traitée ou bien comporte une erreur'});
                
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    init001( id_du_svg , nom_de_la_div_contenant_le_svg ){
        /* mat , d ]{ */
        /* console.log( 'init001' ); */
        this.#div_svg=document.getElementById( nom_de_la_div_contenant_le_svg );
        this.#taille_bordure=this.__ig1.css_dimensions.t_border;
        this.#div_svg.style.maxWidth='calc(100% - var(--t_boutons_carres))';
        this.#div_svg.style.width='calc(100% - var(--t_boutons_carres))';
        this.#div_svg.style.maxHeight='80vh';
        this.#div_svg.style.height='80vh';
        this.#svg_dessin=document.getElementById( id_du_svg );
        var taillereelle=this.#div_svg.getBoundingClientRect();
        var hauteur_de_la_div=taillereelle.height;
        var largeur_de_la_div=taillereelle.width;
        this.#div_svg.style.height=hauteur_de_la_div + 'px';
        this.#div_svg.style.width=largeur_de_la_div + 'px';
        /*
          
          le viewbox du svg est la taille de la div -2*bordure
        */
        this.#hauteur_du_svg=hauteur_de_la_div - 2 * this.#taille_bordure;
        this.#largeur_du_svg=largeur_de_la_div - 2 * this.#taille_bordure;
        this.#hauteur_de_boite=this.__ig1.css_dimensions.t_police + 2 * this.__ig1.css_dimensions.t_padding + 2 * this.#taille_bordure;
        this.#hauteur_de_boite_affichage=this.#hauteur_de_boite + 1 * this.#taille_bordure;
        this.#svg_dessin.setAttribute( 'viewBox' , '0 0 ' + this.#largeur_du_svg + ' ' + this.#hauteur_du_svg );
        this.#svg_dessin.style.width=this.#largeur_du_svg + 'px';
        this.#svg_dessin.style.height=this.#hauteur_du_svg + 'px';
        this.#_dssvg.viewBoxInit=[0,0,this.#largeur_du_svg,this.#hauteur_du_svg];
        this.#div_svg.addEventListener( 'wheel' , this.zoom_avec_roulette.bind( this ) , false );
        this.#svg_dessin.addEventListener( 'mousedown' , this.#souris_bas_listener , false );
        this.#svg_dessin.addEventListener( 'touchstart' , this.#doigt_bas_listener , false );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
      function #message_succes_et_fermer_modale
    */
    #message_succes_modale( donnees ){
        document.getElementById( '__message_modale' ).innerHTML='<div class="yysucces">OK</div>';
        setTimeout( function(){
                document.getElementById( '__message_modale' ).innerHTML='';
        } , 1000 );
    }
    /*
      =============================================================================================================
      function #message_succes_et_fermer_modale
    */
    #message_succes_et_fermer_modale( donnees ){
        document.getElementById( '__message_modale' ).innerHTML='<div class="yysucces">OK</div>';
        setTimeout( function(){
                document.getElementById( '__message_modale' ).innerHTML='';
                this.__ig1.fermer_la_sous_fenetre();
        } , 500 );
    }
    /*
      =============================================================================================================
      function #message_erreur_modale
    */
    #message_erreur_modale( donnees ){
        var t='';
        t+='<div class="yy__0">KO</div>';
        if(donnees.messages){
            for(var i in donnees.messages){
                t+='<div class="yy__0">' + donnees.messages[i] + '</div>';
            }
        }
        document.getElementById( '__message_modale' ).innerHTML=t;
    }
    /*
      =============================================================================================================
    */
    modale_ajouter_une_table(){
        document.getElementById( '__contenu_modale' ).innerHTML=t;
        this.__ig1.global_modale2.showModal();
    }
    /*
      =============================================================================================================
    */
    apres_renommer_une_table1( mat , d ){
        let id_svg_conteneur_table=0;
        let id_svg_du_texte=0;
        let nom_de_la_table='';
        let id_bdd_de_la_base=0;
        let ancien_nom='';
        let nouveau_nom='';
        let id_svg_rectangle_de_la_table=0;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'id_svg_du_texte' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_du_texte=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_bdd_de_la_base' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'nouveau_nom' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nouveau_nom=mat[i + 1][1];
            }else if(mat[i][1] === 'ancien_nom' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                ancien_nom=mat[i + 1][1];
            }
        }
        this.#renommer_table_sur_svg( id_svg_du_texte , id_svg_conteneur_table , id_svg_rectangle_de_la_table , nouveau_nom , ancien_nom );
    }
    /*
      =============================================================================================================
    */
    changer_le_nom_de_table_en_base_et_sur_le_svg( mat , d ){
        let id_svg_du_texte='';
        let id_svg_conteneur_table='';
        let id_svg_rectangle_de_la_table=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_du_texte' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_du_texte=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var nouveau_nom=document.getElementById( 'nouveau_nom' ).value;
        var nom_de_la_table=document.getElementById( 'ancien_nom' ).value;
        id_svg_conteneur_table=parseInt( id_svg_conteneur_table , 10 );
        if(nouveau_nom !== nom_de_la_table){
            let trouve=false;
            var lst=document.getElementById( this.#id_svg_de_la_base_en_cours ).getElementsByTagName( 'rect' );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && 'rectangle_de_table' === lst[i].getAttribute( 'type_element' )){
                    if(parseInt( lst[i].id , 10 ) !== id_svg_rectangle_de_la_table){
                        if(lst[i].getAttribute( 'nom_de_la_table' ) === nouveau_nom){
                            trouve=true;
                            break;
                        }
                    }
                }
            }
            if(trouve === false){
                let source_sql='ALTER TABLE ' + nom_de_la_table + ' RENAME  TO ' + nouveau_nom + '';
                let cmd='';
                cmd+='pm1(m1(n1(' + this.moi + '),f1(executer_sql3(';
                cmd+=' id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')';
                cmd+=' contexte(apres_renommer_une_table1)';
                cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
                cmd+=' id_svg_du_texte(' + id_svg_du_texte + ')';
                cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ')';
                cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+=' ancien_nom(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+=' nouveau_nom(\'' + nouveau_nom.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+='))))';
                let obj={"__xac" : cmd ,"__xva" : {"source_sql" : source_sql ,"operation_table" : 'renommer_une_table'}};
                this.__ig1.envoyer_un_colis_au_worker( obj );
                return({"__xst" : __xsu});
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    #renommer_table_sur_svg( id_svg_du_texte , id_svg_conteneur_table , id_svg_rectangle_de_la_table , nouveau_nom , ancien_nom ){
        id_svg_conteneur_table=parseInt( id_svg_conteneur_table , 10 );
        if(nouveau_nom !== ancien_nom){
            /* changement du visuel */
            id_svg_du_texte=parseInt( id_svg_du_texte , 10 );
            var element_svg=document.getElementById( id_svg_du_texte );
            var j=0;
            for( j=0 ; j < element_svg.childNodes.length ; j++ ){
                if(element_svg.childNodes[j].nodeName.toLowerCase() === '#text'){
                    element_svg.childNodes[j].data=nouveau_nom;
                    /* mise à jour de l'arbre */
                    let t='';
                    t+=nouveau_nom;
                    this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_du_texte].contenu=t;
                    break;
                }
            }
            let nouveau_meta=this.#corrige_meta_table( document.getElementById( id_svg_rectangle_de_la_table ).getAttribute( 'meta_rev_de_la_table' ) , {"nom_de_la_table" : nouveau_nom ,"table" : nouveau_nom} , ancien_nom );
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_de_la_table].proprietes.meta_rev_de_la_table=nouveau_meta.texte;
            /*
              changement des champs nom_de_la_table pour les éléments dans la base courante
            */
            var lst=document.getElementById( this.#id_svg_de_la_base_en_cours ).getElementsByTagName( '*' );
            var i=0;
            for( i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'nom_de_la_table' ) && lst[i].getAttribute( 'nom_de_la_table' ) === ancien_nom){
                    lst[i].setAttribute( 'nom_de_la_table' , nouveau_nom );
                    if(this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes
                           && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_de_la_table
                    ){
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_de_la_table=nouveau_nom;
                    }
                }
                if(lst[i].getAttribute( 'nom_de_la_table_pour_l_index' )
                       && lst[i].getAttribute( 'nom_de_la_table_pour_l_index' ) === ancien_nom
                ){
                    lst[i].setAttribute( 'nom_de_la_table_pour_l_index' , nouveau_nom );
                    if(this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes
                           && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_de_la_table_pour_l_index
                    ){
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_de_la_table_pour_l_index=nouveau_nom;
                    }
                    if(lst[i].getAttribute( 'donnees_rev_de_l_index' )){
                        /*
                          on change les champs meta donnees_rev_de_l_index
                        */
                        let rev_texte=lst[i].getAttribute( 'donnees_rev_de_l_index' );
                        var obj1=this.__ig1.__rev1.rev_tm( rev_texte );
                        if(obj1.__xst === __xsu){
                            let mat2=obj1.__xva;
                            for( let k=1 ; k < mat2.length ; k++ ){
                                if(mat2[k][1] === 'nom_de_la_table_pour_l_index' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                                    mat2[k + 1][1]=nouveau_nom;
                                }
                            }
                            var obj2=this.__ig1.__rev1.matrice_vers_source_rev1( mat2 , 0 , false , 1 );
                            if(obj2.__xst === __xsu){
                                lst[i].setAttribute( 'donnees_rev_de_l_index' , obj2.__xva );
                            }
                        }
                    }
                }
                if(lst[i].getAttribute( 'donnees_rev_du_champ' )
                       && lst[i].getAttribute( 'donnees_rev_du_champ' ).indexOf( ancien_nom ) >= 0
                ){
                    var a_remplacer=new RegExp( ancien_nom , 'g' );
                    lst[i].setAttribute( 'donnees_rev_du_champ' , lst[i].getAttribute( 'donnees_rev_du_champ' ).replace( a_remplacer , nouveau_nom ) );
                }
            }
            var i=0;
            for( i=0 ; i < this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours].length ; i++ ){
                var elem=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i];
                if(elem.nom_parent_table === ancien_nom){
                    /*
                      les champs enfants dépendant de ce nom de table
                    */
                    this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i].nom_parent_table=nouveau_nom;
                    /*  */
                    let id_svg_enfant_champ=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i].id_svg_enfant_champ;
                    let id_svg_rectangle_du_champ_enfant=id_svg_enfant_champ + 1;
                    /*  */
                    let id_svg_parent_champ=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i].id_svg_parent_champ;
                    let id_svg_rectangle_du_champ_parent=id_svg_parent_champ + 1;
                    /* let reference_actuelle=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ_enfant].proprietes.references; */
                    /*  */
                    let nom_du_champ_parent=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ_parent].proprietes.nom_du_champ;
                    let nouvelle_reference=nouveau_nom + ',' + nom_du_champ_parent;
                    this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ_enfant].proprietes.references=nouvelle_reference;
                }
            }
            this.#svg_ajuster_largeur_de_table( id_svg_conteneur_table );
            this.__ig1.fermer_la_sous_fenetre();
            this.#dessiner_le_svg();
        }
    }
    /*
      =============================================================================================================
    */
    changer_le_nom_de_table_sur_le_svg( mat , d ){
        let id_svg_du_texte='';
        let id_svg_conteneur_table='';
        let id_svg_rectangle_de_la_table=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_du_texte' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_du_texte=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        debugger;
        var nouveau_nom=document.getElementById( 'nouveau_nom' ).value;
        var ancien_nom=document.getElementById( 'ancien_nom' ).value;
        if(nouveau_nom !== ancien_nom){
            let trouve=false;
            var lst=document.getElementById( this.#id_svg_de_la_base_en_cours ).getElementsByTagName( 'rect' );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && 'rectangle_de_table' === lst[i].getAttribute( 'type_element' )){
                    if(parseInt( lst[i].id , 10 ) !== id_svg_rectangle_de_la_table){
                        if(lst[i].getAttribute( 'nom_de_la_table' ) === nouveau_nom){
                            trouve=true;
                            break;
                        }
                    }
                }
            }
            if(trouve === false){
                this.#renommer_table_sur_svg( id_svg_du_texte , id_svg_conteneur_table , id_svg_rectangle_de_la_table , nouveau_nom , ancien_nom );
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #recuperer_prochain_id_svg(){
        var i=0;
        var j=0;
        var max_id=-1;
        var lst=this.#svg_dessin.getElementsByTagName( '*' );
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].id && this.__ig1.est_num( lst[i].id )){
                j=parseInt( lst[i].id , 10 );
                if(j > max_id){
                    max_id=j;
                }
            }
        }
        max_id++;
        return max_id;
    }
    /*
      =============================================================================================================
    */
    ajouter_une_table_provenant_de_modale( mat , d ){
        let id_de_la_zone='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_de_la_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_de_la_zone=mat[i + 1][1];
            }
        }
        var nom_de_la_table=document.getElementById( id_de_la_zone ).value;
        let trouve=false;
        var lst=document.getElementById( this.#id_svg_de_la_base_en_cours ).getElementsByTagName( 'rect' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && 'rectangle_de_table' === lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'nom_de_la_table' ) === nom_de_la_table){
                    trouve=true;
                    break;
                }
            }
        }
        if(trouve === false){
            var j=0;
            var i=0;
            var indice_courant=this.#recuperer_prochain_id_svg();
            var id_svg_conteneur_table=indice_courant;
            var meta_table='';
            meta_table+='meta(';
            meta_table+='nom_de_la_table( \'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            meta_table+='table( \'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            meta_table+='genre_meta(table_de_base),';
            for(let i in this.#liste_des_meta_table){
                meta_table+=this.#liste_des_meta_table[i].nom_du_meta_table + '(\'' + document.getElementById( 'vv_' + this.#liste_des_meta_table[i].nom_du_meta_table ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            }
            meta_table+='transform_table_sur_svg( translate( 20 , 20 ))';
            meta_table+=')';
            var a=this.#ajouter_table_a_svg( nom_de_la_table , indice_courant , [20,20] , meta_table );
            var id_svg_conteneur_table=a.id_svg_conteneur_table;
            indice_courant+=2;
            var a=this.#ajouter_nom_de_table_au_svg( nom_de_la_table , indice_courant , id_svg_conteneur_table , 0 ,  /* est_table_virtuelle */ 0 , false );
            this.__ig1.fermer_la_sous_fenetre();
            this.#dessiner_le_svg();
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajouter_un_champ_de_modale( mat ){
        let id_svg_conteneur_table=0;
        let nom_de_la_table='';
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var nom_du_champ=document.getElementById( 'vv_nom_du_champ' ).value;
        let objxx=this.verifier_doublon_champ_index( nom_du_champ );
        if(objxx.__xst !== __xsu){
            return objxx;
        }
        var typologie=document.getElementById( 'chp_prefixe_genre' ).value;
        var genre=document.getElementById( 'vv_genre1' ).value;
        var espece_du_champ=document.getElementById( 'chp_espece_genre' ).value.toUpperCase();
        var longueur_du_champ=document.getElementById( 'che_longueur_genre' ).value;
        var primary_key=document.getElementById( 'che_est_primaire_genre' ).checked ? ( 1 ) : ( 0 );
        var non_nulle=document.getElementById( 'che_est_obligatoire_genre' ).checked ? ( 1 ) : ( 0 );
        var auto_increment=document.getElementById( 'che_est_incrément_genre' ).checked ? ( 1 ) : ( 0 );
        var a_une_valeur_par_defaut=document.getElementById( 'che_a_init_genre' ).checked ? ( 1 ) : ( 0 );
        var la_valeur_par_defaut_est_caractere=document.getElementById( 'che_init_est_mot_genre' ).checked ? ( 1 ) : ( 0 );
        var valeur_par_defaut=document.getElementById( 'cht_valeur_init_genre' ).value;
        var cht_fonction_init='';
        try{
            cht_fonction_init=document.getElementById( 'cht_fonction_init' ).value;
        } catch {}
        var cht_fonction_tstchp='';
        try{
            cht_fonction_tstchp=document.getElementById( 'cht_fonction_tstchp' ).value;
        } catch {}
        var references='';
        /*
          if(document.getElementById( 'table_mère' ).value.trim() !== ''
          && document.getElementById( 'champ_père' ).value.trim() !== ''
          ){
          references=document.getElementById( 'table_mère' ).value + ',' + document.getElementById( 'champ_père' ).value;
          }
        */
        var masquer_champ_dans_svg=document.getElementById( 'masquer_champ_dans_svg' ).checked ? ( 1 ) : ( 0 );
        var est_pas_cascade_quand_maj=document.getElementById( 'est_pas_cascade_quand_maj' ).checked ? ( 1 ) : ( 0 );
        var decimal_peut_etre_negatif=document.getElementById( 'decimal_peut_etre_negatif' ).checked ? ( 1 ) : ( 0 );
        var refe_enfant_droite=document.getElementById( 'refe_enfant_droite' ).checked ? ( 1 ) : ( 0 );
        var refe_parent_gauche=document.getElementById( 'refe_parent_gauche' ).checked ? ( 1 ) : ( 0 );
        var est_libelle_lien=document.getElementById( 'est_libelle_lien' ).checked ? ( 1 ) : ( 0 );
        var j=0;
        var i=0;
        let trouve=false;
        var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'text' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && 'texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'nom_du_champ' ) === nom_du_champ){
                    trouve=true;
                    break;
                }
            }
        }
        if(trouve === true){
            return({"__xst" : __xer ,"__xme" : 'le champ existe déjà'});
        }
        document.getElementById( 'zone_message_ajouter_un_champ' ).innerHTML='';
        if(typologie === '' || nom_du_champ === '' || espece_du_champ === '' || genre === ''){
            return({
                    "__xst" : __xer ,
                    "__xme" : 'Vous devez choisir un type de champ et une typologie et renseigner le nom du champ [' + this.__ig1.nl2() + ']'
                });
        }
        /*#
          if(document.getElementById( 'table_mère' ).value !== '' || document.getElementById( 'champ_père' ).value !== ''){
              if(document.getElementById( 'table_mère' ).value === '' || document.getElementById( 'champ_père' ).value === ''){
                  return({"__xst" : __xer ,"__xme" : 'erreur sur la table mère ou le champ père'});
              }
              
              //la référence croisée existe-t-elle dans le svg
              
              trouve=false;
              var elems2=document.getElementById( this.#id_svg_de_la_base_en_cours ).getElementsByTagName( 'rect' );
              for( var j=0 ; j < elems2.length && trouve === false ; j++ ){
                  if(elems2[j].getAttribute( 'type_element' )
                         && elems2[j].getAttribute( 'type_element' ) === "rectangle_de_champ"
                         && elems2[j].getAttribute( 'nom_de_la_table' )
                         && elems2[j].getAttribute( 'nom_de_la_table' ) === document.getElementById( 'table_mère' ).value
                         && elems2[j].getAttribute( 'nom_du_champ' )
                         && elems2[j].getAttribute( 'nom_du_champ' ) === document.getElementById( 'champ_père' ).value
                  ){
                      trouve=true;
                      break;
                  }
              }
              if(trouve === false){
                  return({"__xst" : __xer ,"__xme" : 'table mère ou champ père non trouvé'});
              }
          }
        */
        var indice_courant=this.#recuperer_prochain_id_svg();
        var rev='';
        rev+='meta(';
        rev+='    genre_meta(champ)';
        rev+='    nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        rev+='    espece_du_champ(' + espece_du_champ + ')';
        if(longueur_du_champ !== ''){
            rev+='    longueur_du_champ(' + longueur_du_champ + ')';
        }
        rev+='    typologie(' + typologie + ')';
        rev+='    genre(' + genre + ')';
        rev+='    nom_bref_du_champ(\'' + document.getElementById( 'meta_ajouter__nom_bref_du_champ' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        rev+='    libelle_du_champ(\'' + document.getElementById( 'meta_ajouter__libelle_du_champ' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        rev+='    entete_distant_du_champ(\'' + document.getElementById( 'meta_ajouter__entete_distant_du_champ' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        /* rev+='    suggestion_du_champ(\'' + document.getElementById( 'meta_ajouter__suggestion_du_champ' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')'; */
        rev+='    suggestion_du_champ(\'\')';
        rev+='    description_du_champ(\'' + document.getElementById( 'meta_ajouter__description_du_champ' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        if(document.getElementById( 'meta_ajouter__fonction_pour_liste1' )){
            rev+='    fonction_pour_liste1(\'' + document.getElementById( 'meta_ajouter__fonction_pour_liste1' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        }
        rev+='    libelle_grandeur(\'' + document.getElementById( 'meta_ajouter__libelle_grandeur' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        rev+='    chi_id_parametre(' + document.getElementById( 'meta_ajouter__chi_id_parametre' ) + ')';
        rev+='    masquer_champ_dans_svg(' + masquer_champ_dans_svg + ')';
        rev+='    est_pas_cascade_quand_maj(' + est_pas_cascade_quand_maj + ')';
        rev+='    est_pas_cascade_quand_maj(' + decimal_peut_etre_negatif + ')';
        rev+='    refe_enfant_droite(' + refe_enfant_droite + ')';
        rev+='    refe_parent_gauche(' + refe_parent_gauche + ')';
        rev+='    est_libelle_lien(' + est_libelle_lien + ')';
        rev+=')';
        var a=this.#ajouter_champ_a_arbre( nom_du_champ , indice_courant , id_svg_conteneur_table , nom_de_la_table , this.#id_bdd_de_la_base_en_cours , rev , primary_key , non_nulle , auto_increment , references , a_une_valeur_par_defaut , espece_du_champ , longueur_du_champ , valeur_par_defaut , la_valeur_par_defaut_est_caractere , cht_fonction_init , cht_fonction_tstchp );
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        /*
          après création du champ, on va l'éditer directement
        */
        let id_svg_champ_en_cours=0;
        var cmd='';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\') ';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        let lst1=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'g' );
        for( let i=0 ; i < lst1.length ; i++ ){
            if(lst1[i].getAttribute( 'type_element' )
                   && lst1[i].getAttribute( 'type_element' ) === 'conteneur_de_champ'
                   && lst1[i].getAttribute( 'nom_du_champ' )
                   && lst1[i].getAttribute( 'nom_du_champ' ) === nom_du_champ
            ){
                id_svg_champ_en_cours=parseInt( lst1[i].id , 10 );
                break;
            }
        }
        if(id_svg_champ_en_cours > 0){
            cmd+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
            let obj1=this.__ig1.__rev1.rev_tm( cmd );
            this.modale_modifier_le_champ( obj1.__xva , 0 );
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    changer_le_nom_d_index_de_modale( mat , d ){
        let id_svg_text=0;
        let id_svg_conteneur_table=0;
        let id_svg_rectangle_de_l_index=0;
        let id_svg_conteneur_d_index=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_text' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_text=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_rectangle_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_l_index=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_d_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_d_index=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var nouveau_nom=document.getElementById( 'nouveau_nom' ).value;
        var ancien_nom=document.getElementById( 'ancien_nom' ).value;
        if(nouveau_nom !== ancien_nom){
            let trouve=false;
            var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'rect' );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && 'rectangle_d_index' === lst[i].getAttribute( 'type_element' )){
                    if(parseInt( lst[i].id , 10 ) !== id_svg_rectangle_de_l_index){
                        if(lst[i].getAttribute( 'nom_de_l_index' ) === nouveau_nom){
                            trouve=true;
                            break;
                        }
                    }
                }
            }
            if(trouve === false){
                /* changement du visuel */
                var id_zone_element_svg=parseInt( id_svg_text , 10 );
                var element_svg=document.getElementById( id_zone_element_svg );
                var j=0;
                for( j=0 ; j < element_svg.childNodes.length ; j++ ){
                    if(element_svg.childNodes[j].nodeName.toLowerCase() === '#text'){
                        element_svg.childNodes[j].data=nouveau_nom;
                        /* mise à jour de l'arbre */
                        /*
                          carré vert 
                        */
                        let t='';
                        t+='' + nouveau_nom;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_zone_element_svg].contenu=t;
                        break;
                    }
                }
                var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( '*' );
                var i=0;
                for( i=0 ; i < lst.length ; i++ ){
                    if('rectangle_d_index' === lst[i].getAttribute( 'type_element' )
                           && parseInt( lst[i].id , 10 ) === id_svg_rectangle_de_l_index
                    ){
                        lst[i].setAttribute( 'nom_de_l_index' , nouveau_nom );
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_de_l_index=nouveau_nom;
                    }
                }
                this.#svg_ajuster_largeur_de_table( id_svg_conteneur_table );
                this.__ig1.fermer_la_sous_fenetre();
                this.#dessiner_le_svg();
                return({"__xst" : __xsu});
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
      On a changé le nom du champ dans le fichier de la bdd, 
      on le change maintenant sur ce schema
    */
    apres_renommer_un_champs1( mat , d ){
        let id_svg_conteneur_table=0;
        let id_svg_text=0;
        let id_svg_champ_en_cours=0;
        let nom_de_la_table='';
        let ancien_nom='';
        let nouveau_nom='';
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'id_svg_text' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_text=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'nouveau_nom' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nouveau_nom=mat[i + 1][1];
            }else if(mat[i][1] === 'ancien_nom' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                ancien_nom=mat[i + 1][1];
            }
        }
        this.#changer_le_nom_de_champ_sur_le_svg( id_svg_conteneur_table , id_svg_text , id_svg_champ_en_cours , nouveau_nom , ancien_nom );
    }
    /*
      =============================================================================================================
      Change en bdd et sur le svg
    */
    changer_le_nom_de_champ_de_modale( mat ){
        let id_svg_conteneur_table=0;
        let id_svg_text=0;
        let id_svg_champ_en_cours=0;
        let nom_de_la_table='';
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_text' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_text=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var nouveau_nom=document.getElementById( 'nouveau_nom' ).value;
        let objxx=this.verifier_doublon_champ_index( nouveau_nom );
        if(objxx.__xst !== __xsu){
            return objxx;
        }
        var ancien_nom=document.getElementById( 'ancien_nom' ).value;
        if(nouveau_nom !== ancien_nom){
            let trouve=false;
            var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'text' );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && 'texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                    if(parseInt( lst[i].id , 10 ) !== id_svg_text){
                        if(lst[i].getAttribute( 'nom_du_champ' ) === nouveau_nom){
                            trouve=true;
                            break;
                        }
                    }
                }
            }
            if(trouve === false){
                let source_sql='ALTER TABLE ' + nom_de_la_table + ' RENAME COLUMN ' + ancien_nom + ' TO ' + nouveau_nom + '';
                let cmd='';
                cmd+='pm1(m1(n1(' + this.moi + '),f1(executer_sql3(';
                cmd+=' id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + '),';
                cmd+=' contexte(renommer_en_bdd_un_champ)';
                /* anciens maj */
                cmd+='    id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')';
                cmd+='    id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
                cmd+='    id_svg_text(' + id_svg_text + ')';
                cmd+='    id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
                cmd+='    nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+='    nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+='    ancien_nom(\'' + ancien_nom.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+='    nouveau_nom(\'' + nouveau_nom.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                cmd+='))))';
                let obj={"__xac" : cmd ,"__xva" : {"source_sql" : source_sql ,"operation_table" : 'renommer_un_champs'}};
                this.__ig1.envoyer_un_colis_au_worker( obj );
                return({"__xst" : __xsu});
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    #changer_le_nom_de_champ_sur_le_svg( id_svg_conteneur_table , id_svg_text , id_svg_champ_en_cours , nouveau_nom , ancien_nom ){
        var id_zone_element_svg=parseInt( id_svg_text , 10 );
        var element_svg=document.getElementById( id_zone_element_svg );
        var j=0;
        for( j=0 ; j < element_svg.childNodes.length ; j++ ){
            if(element_svg.childNodes[j].nodeName.toLowerCase() === '#text'){
                element_svg.childNodes[j].data=nouveau_nom;
                /* mise à jour de l'arbre */
                this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_zone_element_svg].contenu=nouveau_nom;
                break;
            }
        }
        let id_svg_rectangle_du_champ=id_svg_champ_en_cours + 1;
        let rectangle=document.getElementById( id_svg_rectangle_du_champ );
        let variation={"champ" : nouveau_nom ,"nom_du_champ" : nouveau_nom};
        let obj_donnees_rev_du_champ=this.#corrige_meta_champ( rectangle.getAttribute( 'donnees_rev_du_champ' ) , variation , nouveau_nom );
        if(obj_donnees_rev_du_champ.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
        }
        rectangle.setAttribute( 'donnees_rev_du_champ' , obj_donnees_rev_du_champ.texte );
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ].proprietes.donnees_rev_du_champ=obj_donnees_rev_du_champ.texte;
        /*
          changement des champs nom_du_champ pour les éléments dans la base courante
        */
        var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( '*' );
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'nom_du_champ' ) && lst[i].getAttribute( 'nom_du_champ' ) === ancien_nom){
                lst[i].setAttribute( 'nom_du_champ' , nouveau_nom );
                if(this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes
                       && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_du_champ
                ){
                    this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.nom_du_champ=nouveau_nom;
                }
            }
            if(lst[i].getAttribute( 'type_element' ) && 'rectangle_d_index' === lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'champs' ) && lst[i].getAttribute( 'champs' ).indexOf( '\'' + ancien_nom + '\'' ) >= 0){
                    let tt=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.champs;
                    let rgx=new RegExp( '\'' + ancien_nom + '\'' , "g" );
                    tt=tt.replace( rgx , '\'' + nouveau_nom + '\'' );
                    this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.champs=tt;
                }
            }
        }
        for( var i=0 ; i < this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours].length ; i++ ){
            var elem=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i];
            if(elem.nom_parent_champ === ancien_nom){
                this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i].nom_parent_champ=nouveau_nom;
                /*
                  on réaffecte les enfants dépendants 
                */
                let id_svg_enfant_champ=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i].id_svg_enfant_champ;
                let id_svg_rectangle_enfant_champ=id_svg_enfant_champ + 1;
                let id_svg_enfant_table=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][i].id_svg_enfant_table;
                let id_svg_rectangle_enfant_table=id_svg_enfant_table + 1;
                /*  */
                let nom_de_la_table_enfant=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_enfant_table].proprietes.nom_de_la_table;
                let nouvelle_reference=nom_de_la_table_enfant + ',' + nouveau_nom;
                this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_enfant_champ].proprietes.references=nouvelle_reference;
            }
        }
        this.#svg_ajuster_largeur_de_table( id_svg_conteneur_table );
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
    }
    /*
      =============================================================================================================
    */
    verifier_doublon_champ_index( nom_du_champ ){
        let doublon_champ_index_deja_affiche=[];
        let message_doublons_champs=[];
        for( let i=0 ; i < this.tableau_des_bases_tables_champs.length ; i++ ){
            if(this.#id_bdd_de_la_base_en_cours === this.tableau_des_bases_tables_champs[i][0]){
                for( let j=i + 1 ; j < this.tableau_des_bases_tables_champs.length ; j++ ){
                    if(this.#id_bdd_de_la_base_en_cours === this.tableau_des_bases_tables_champs[j][0]){
                        if(this.tableau_des_bases_tables_champs[i][2] === nom_du_champ){
                            if(!doublon_champ_index_deja_affiche.includes( this.tableau_des_bases_tables_champs[i][2] )){
                                message_doublons_champs.push( '<b>' + this.tableau_des_bases_tables_champs[i][2] + '</b> ' + this.tableau_des_bases_tables_champs[i][0] + ' ' + this.tableau_des_bases_tables_champs[i][1] );
                                doublon_champ_index_deja_affiche.push( this.tableau_des_bases_tables_champs[i][2] );
                            }
                        }
                    }
                }
            }
        }
        if(message_doublons_champs.length > 0){
            this.__ig1.affiche_les_messages( {"__xst" : __xal ,"__xme" : 'Attention, doublons<br />' + message_doublons_champs.join( '<br />' )} );
            return({"__xst" : __xer ,"__xme" : 'Attention, ce nom de champ est déjà utilisé comme index'});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
      Change sur le svg uniquement
    */
    changer_le_nom_de_champ_de_modale_sur_le_schema( mat , d ){
        let id_svg_conteneur_table=0;
        let id_svg_text=0;
        let id_svg_champ_en_cours=0;
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_text' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_text=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var nouveau_nom=document.getElementById( 'nouveau_nom' ).value;
        let objxx=this.verifier_doublon_champ_index( nouveau_nom );
        if(objxx.__xst !== __xsu){
            return objxx;
        }
        var ancien_nom=document.getElementById( 'ancien_nom' ).value;
        if(nouveau_nom !== ancien_nom){
            let trouve=false;
            var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'text' );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && 'texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                    if(parseInt( lst[i].id , 10 ) !== id_svg_text){
                        if(lst[i].getAttribute( 'nom_du_champ' ) === nouveau_nom){
                            trouve=true;
                            break;
                        }
                    }
                }
            }
            if(trouve === false){
                this.#changer_le_nom_de_champ_sur_le_svg( id_svg_conteneur_table , id_svg_text , id_svg_champ_en_cours , nouveau_nom , ancien_nom );
            }
        }
        this.__ig1.fermer_la_sous_fenetre();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modifier_un_index_de_modale( mat , d ){
        let id_svg_rectangle_de_l_index=0;
        let nom_de_l_index='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_l_index=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_l_index=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        id_svg_rectangle_de_l_index=parseInt( id_svg_rectangle_de_l_index , 10 );
        if(document.getElementById( 'liste_des_champs_de_l_index' ).value.trim() === ''){
            return({"__xst" : __xer ,"__xme" : 'la liste des champs est vide ' + this.__ig1.nl2()});
        }
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_de_l_index].proprietes['champs']=document.getElementById( 'liste_des_champs_de_l_index' ).value;
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_de_l_index].proprietes['unique']=document.getElementById( 'unique' ).checked ? ( 1 ) : ( 0 );
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_de_l_index].proprietes['donnees_rev_de_l_index']='meta( genre_meta(index_de_table) , message( \'' + document.getElementById( 'meta_modifier__message' ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\' ))';
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_un_index_dans_rev_de_modale( mat , d ){
        let id_svg_rectangle_de_l_index=0;
        let nom_de_l_index=0;
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_l_index=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_l_index=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var id_de_l_index=parseInt( document.getElementById( id_svg_rectangle_de_l_index ).parentNode.id , 10 );
        this.#supprimer_recursivement_les_elements_de_l_arbre( this.#id_bdd_de_la_base_en_cours , id_de_l_index );
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_un_index_dans_base_de_modale( mat , d ){
        let id_svg_rectangle_de_l_index=0;
        let nom_de_l_index='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_l_index=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_l_index=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var source_sql='DROP INDEX ' + nom_de_l_index;
        let obj={
             /*  */
            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')))))' ,
            "__xva" : {
                 /*  */
                "source_sql" : source_sql ,
                "operation_table" : 'supprimer_l_index'
            }
        };
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
      Quand un index ne fonctionne pas à cause de doublons, il faut les rechercher 
      
    */
    analyser_l_index( mat , d ){
        let id_svg_rectangle_de_l_index=0;
        let nom_de_l_index='';
        let nom_de_la_table='';
        let id_svg_conteneur_table=0;
        let id_svg_de_la_base_en_cours=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_l_index=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_l_index=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        if(id_svg_rectangle_de_l_index > 0 && id_svg_conteneur_table > 0){
            let primary_key='';
            let lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'rect' );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' )
                       && 'rectangle_de_champ' === lst[i].getAttribute( 'type_element' )
                       && lst[i].getAttribute( 'primary_key' )
                       && '1' === lst[i].getAttribute( 'primary_key' )
                ){
                    primary_key=lst[i].getAttribute( 'nom_du_champ' );
                    break;
                }
            }
            if(primary_key === ''){
                return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ clé primaire n\'a pas été trouvé pour cette table'} ));
            }
            let element_svg_rectangle_de_l_index=document.getElementById( id_svg_rectangle_de_l_index );
            let champs=element_svg_rectangle_de_l_index.getAttribute( 'champs' );
            let liste_des_champs=champs.split( ',' );
            console.log( liste_des_champs );
            if(liste_des_champs.length <= 0){
                return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'les champs de l\'index n\'ont pas été trouvés'} ));
            }
            let source_sql='';
            let les_champs='T0.' + primary_key + ' , T1.' + primary_key + ' ';
            for( let i=0 ; i < liste_des_champs.length ; i++ ){
                les_champs+=', T0.' + liste_des_champs[i].replace( /\'/g , '' );
                les_champs+=', T1.' + liste_des_champs[i].replace( /\'/g , '' );
                liste_des_champs[i]=liste_des_champs[i].replace( /\'/g , '' );
            }
            let liste_des_champs_avec_type={};
            for( let i=0 ; i < liste_des_champs.length ; i++ ){
                for( let j=0 ; j < lst.length ; j++ ){
                    if(lst[j].getAttribute( 'type_element' )
                           && 'rectangle_de_champ' === lst[j].getAttribute( 'type_element' )
                           && lst[j].getAttribute( 'nom_du_champ' ) === liste_des_champs[i]
                    ){
                        liste_des_champs_avec_type[lst[j].getAttribute( 'nom_du_champ' )]={"espece_du_champ" : lst[j].getAttribute( 'espece_du_champ' )};
                    }
                }
            }
            console.log( 'liste_des_champs_avec_type=' , liste_des_champs_avec_type );
            source_sql='SELECT ' + les_champs + '\r\n';
            source_sql+='FROM ' + nom_de_la_table + ' T0 , ' + nom_de_la_table + ' T1 \r\n';
            source_sql+='WHERE T0.' + primary_key + ' <> T1.' + primary_key + ' \r\n';
            les_champs='';
            for( let i=0 ; i < liste_des_champs.length ; i++ ){
                les_champs+='AND T0.' + liste_des_champs[i].replace( /\'/g , '' ) + ' =  T1.' + liste_des_champs[i].replace( /\'/g , '' ) + '\r\n';
            }
            source_sql+=les_champs + '\r\n';
            console.log( 'source_sql=' , source_sql );
            source_sql+=' LIMIT 100';
            let obj={
                 /*  */
                "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')))))' ,
                "__xva" : {
                     /*  */
                    "source_sql" : source_sql ,
                    "operation_table" : 'analyser_l_index' ,
                    "liste_des_champs" : liste_des_champs ,
                    "primary_key" : primary_key ,
                    "id_svg_rectangle_de_l_index" : id_svg_rectangle_de_l_index ,
                    "id_svg_conteneur_table=" : id_svg_conteneur_table ,
                    "nom_de_la_table" : nom_de_la_table ,
                    "id_svg_de_la_base_en_cours" : id_svg_de_la_base_en_cours ,
                    "id_bdd_de_la_base" : this.#id_bdd_de_la_base_en_cours ,
                    "liste_des_champs_avec_type" : liste_des_champs_avec_type
                }
            };
            this.__ig1.envoyer_un_colis_au_worker( obj );
            return({"__xst" : __xsu});
        }
        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'erreur de l\'analyse de l\'index '} ));
    }
    /*
      =============================================================================================================
    */
    ajouter_un_index_dans_base_de_modale( mat , d ){
        let id_svg_rectangle_de_l_index=0;
        let nom_de_l_index='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_l_index=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_l_index=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        let obji=this.#creer_definition_index_en_rev( document.getElementById( id_svg_rectangle_de_l_index ) );
        if(obji.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : obji.__xme});
        }
        let rev_texte=obji.__xva;
        var obj1=this.__ig1.__rev1.rev_tm( rev_texte );
        if(obj1.__xst === __xsu){
            var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                var source_sql=obj2.__xva;
                let obj={
                     /*  */
                    "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')))))' ,
                    "__xva" : {
                         /*  */
                        "source_sql" : source_sql ,
                        "operation_table" : 'ajouter_l_index'
                    }
                };
                this.__ig1.envoyer_un_colis_au_worker( obj );
                return({"__xst" : __xsu});
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    ajouter_en_bdd_le_champ_de_modale( mat , d ){
        let id_svg_text=0;
        let id_svg_conteneur_table=0;
        let nom_du_champ='';
        let id_svg_rectangle_du_champ=0;
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_text' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_text=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_rectangle_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_du_champ=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var definition_du_champ='';
        var a=document.getElementById( id_svg_rectangle_du_champ );
        if(a.getAttribute( 'type_element' ) && a.getAttribute( 'type_element' ) === 'rectangle_de_champ'){
            definition_du_champ='sql(' + this.creer_definition_de_champ_a_partir_de_svg_rectangle( id_svg_rectangle_du_champ ) + ')';
            var obj1=this.__ig1.__rev1.rev_tm( definition_du_champ );
            if(obj1.__xst === __xsu){
                var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
                if(obj2.__xst === __xsu){
                    var source_sql='ALTER TABLE `' + nom_de_la_table + '` ADD COLUMN ' + obj2.__xva + ';';
                    let obj={
                         /*  */
                        "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(executer_sql3(id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + '),contexte(ajouter_en_bdd_le_champ)))))' ,
                        "__xva" : {
                             /*  */
                            "source_sql" : source_sql ,
                            "operation_table" : 'ajouter_un_champ'
                        }
                    };
                    this.__ig1.envoyer_un_colis_au_worker( obj );
                }else{
                    debugger;
                }
            }else{
                debugger;
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_le_champ_de_modale( mat , d ){
        let id_svg_text=0;
        let id_svg_conteneur_table=0;
        let nom_du_champ='';
        let id_svg_rectangle_du_champ=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_text' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_text=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_rectangle_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_du_champ=parseInt( mat[i + 1][1] , 10 );
            }
        }
        id_svg_rectangle_du_champ=parseInt( id_svg_rectangle_du_champ , 10 );
        var elt_parent=document.getElementById( id_svg_text ).parentNode;
        var id_parent=parseInt( elt_parent.id , 10 );
        var nom_de_la_table=elt_parent.getAttribute( 'nom_de_la_table' );
        this.#supprimer_recursivement_les_elements_de_l_arbre( this.#id_bdd_de_la_base_en_cours , id_parent );
        /*
          Il faut supprimer les indexes 
        */
        var i={};
        for(i in this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg){
            var elt=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i];
            if(elt === null){
                continue;
            }
            if(elt.proprietes
                   && elt.proprietes.type_element === 'rectangle_d_index'
                   && elt.proprietes.nom_de_la_table_pour_l_index === nom_de_la_table
                   && elt.proprietes.donnees_rev_de_l_index
                   && elt.proprietes.donnees_rev_de_l_index.indexOf( nom_du_champ ) >= 0
            ){
                /*
                  
                  il faut supprimer le champ de cet index puis supprimer l'index s'il n'y a plus de champ
                */
                var obj=this.__ig1.__rev1.rev_tm( elt.proprietes.donnees_rev_de_l_index );
                if(obj.__xst === __xsu){
                    var j=0;
                    for( j=0 ; j < obj.__xva.length ; j++ ){
                        if(obj.__xva[j][1] === 'champs' && obj.__xva[j][3] === 0 && obj.__xva[j][2] === 'f'){
                            var k=j + 1;
                            for( k=j + 1 ; k < obj.__xva.length ; k++ ){
                                if(obj.__xva[k][1] === nom_du_champ && obj.__xva[k][2] === 'c'){
                                    /*
                                      ce champ est dans l'index, si c'est le seul champ, on supprime l'index,
                                      sinon on le retire du champ
                                    */
                                    if(obj.__xva[obj.__xva[k][7]][8] === 1){
                                        /*
                                          c'est le seul champ de l'index, on supprime l'index
                                        */
                                        this.#supprimer_recursivement_les_elements_de_l_arbre( this.#id_bdd_de_la_base_en_cours , elt.id_parent );
                                    }else{
                                        var nouvelle_matrice=this.__ig1.__rev1.supprimer_un_element_de_la_matrice( obj.__xva , k , 0 );
                                        var obj=this.__ig1.__rev1.matrice_vers_source_rev1( nouvelle_matrice , 0 , false , 1 );
                                        if(obj.__xst === __xsu){
                                            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.donnees_rev_de_l_index=obj.__xva;
                                        }else{
                                            debugger;
                                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                                        }
                                    }
                                }
                            }
                        }
                    }
                }else{
                    debugger;
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
            }
        }
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modifier_un_champ_de_modale( mat , d ){
        let id_svg_rectangle_du_champ=0;
        let nom_du_champ='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_du_champ=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        id_svg_rectangle_du_champ=parseInt( id_svg_rectangle_du_champ , 10 );
        let a=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ];
        a.proprietes.refe_enfant_droite=document.getElementById( 'refe_enfant_droite' ).checked ? ( 1 ) : ( 0 );
        a.proprietes.refe_parent_gauche=document.getElementById( 'refe_parent_gauche' ).checked ? ( 1 ) : ( 0 );
        a.proprietes.est_libelle_lien=document.getElementById( 'est_libelle_lien' ).checked ? ( 1 ) : ( 0 );
        a.proprietes.entete_distant_du_champ=document.getElementById( 'meta_modifier__entete_distant_du_champ' ).value.trim();
        if(a.proprietes.est_libelle_lien === 1 && a.proprietes.entete_distant_du_champ === ''){
            return({"__xst" : "__xer" ,"__xme" : "un entête distant doit être spécifié pour un libellé lien"});
        }
        let base_mere=document.getElementById( 'base_mère' ).value.trim();
        let table_mere=document.getElementById( 'table_mère' ).value.trim();
        let champ_pere=document.getElementById( 'champ_père' ).value.trim();
        let reference_amont_ou_aval=false;
        if(base_mere !== '' && this.#id_bdd_de_la_base_en_cours !== base_mere){
            /* le lien est sur une autre base */
            a['reference_externe']='(' + base_mere + ' , \'' + table_mere + '\' , \'' + champ_pere + '\')';
        }else{
            a['reference_externe']='';
            if(table_mere !== ''){
                reference_amont_ou_aval=true;
                if(document.getElementById( 'champ_père' ).value !== ''){
                    var reference_amont_aval=-1;
                    var id_du_path=-1;
                    var j={};
                    for(j in this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours]){
                        if(this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j]
                               && this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].id_svg_enfant_champ === id_svg_rectangle_du_champ - 1
                        ){
                            reference_amont_aval=j;
                            id_du_path=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].id_du_path;
                            break;
                        }
                    }
                    /* recherche des liens croisés */
                    var id_svg_parent_champ=0;
                    var id_svg_enfant_table=0;
                    var id_svg_parent_table=0;
                    var max_id_svg=-1;
                    var lst2=this.#svg_dessin.getElementsByTagName( '*' );
                    for( j=0 ; j < lst2.length ; j++ ){
                        if(lst2[j].id && this.__ig1.est_num( lst2[j].id )){
                            var k=parseInt( lst2[j].id , 10 );
                            if(k > max_id_svg){
                                max_id_svg=k;
                            }
                        }
                        if(lst2[j].getAttribute( 'type_element' )
                               && lst2[j].getAttribute( 'type_element' ) === 'rectangle_de_champ'
                               && lst2[j].getAttribute( 'id_svg_de_la_base_en_cours' ) == this.#id_svg_de_la_base_en_cours
                        ){
                            if(lst2[j].getAttribute( 'nom_du_champ' ) === document.getElementById( 'champ_père' ).value
                                   && lst2[j].getAttribute( 'nom_de_la_table' ) === document.getElementById( 'table_mère' ).value
                            ){
                                id_svg_parent_champ=parseInt( lst2[j].id , 10 ) - 1;
                            }
                        }
                        if(lst2[j].getAttribute( 'type_element' )
                               && lst2[j].getAttribute( 'type_element' ) === 'rectangle_de_nom_de_table'
                               && lst2[j].getAttribute( 'id_svg_de_la_base_en_cours' ) == this.#id_svg_de_la_base_en_cours
                        ){
                            if(lst2[j].getAttribute( 'nom_de_la_table' ) === nom_de_la_table){
                                id_svg_enfant_table=parseInt( lst2[j].getAttribute( 'id_svg_conteneur_table' ) , 10 );
                            }
                        }
                        if(lst2[j].getAttribute( 'type_element' )
                               && lst2[j].getAttribute( 'type_element' ) === 'rectangle_de_nom_de_table'
                               && lst2[j].getAttribute( 'id_svg_de_la_base_en_cours' ) == this.#id_svg_de_la_base_en_cours
                        ){
                            if(lst2[j].getAttribute( 'nom_de_la_table' ) === document.getElementById( 'table_mère' ).value){
                                id_svg_parent_table=parseInt( lst2[j].getAttribute( 'id_svg_conteneur_table' ) , 10 );
                            }
                        }
                    }
                    let nn=document.getElementById( 'che_est_obligatoire_genre' ).checked ? ( '1' ) : ( '0' );
                    let couleur='stroke:coral;stroke-opacity:0.6';
                    if(nn === '1'){
                        couleur='stroke:brown;stroke-opacity:0.6';
                    }
                    if(reference_amont_aval === -1){
                        /*
                          si le champ n'était pas lié il faut ajouter un nouveau lien
                        */
                        max_id_svg++;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[max_id_svg]={
                            "type" : 'g' ,
                            "id" : max_id_svg ,
                            "id_parent" : this.#id_svg_de_la_base_en_cours ,
                            "proprietes" : {
                                "id" : max_id_svg ,
                                "type_element" : 'conteneur_reference_croisée' ,
                                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                                "id_svg_parent_table" : id_svg_parent_table ,
                                "id_svg_parent_champ" : id_svg_parent_champ ,
                                "id_svg_enfant_table" : id_svg_enfant_table ,
                                "id_svg_enfant_champ" : id_svg_rectangle_du_champ - 1 ,
                                "nom_parent_base" : base_mere ,
                                "nom_parent_table" : table_mere ,
                                "nom_parent_champ" : champ_pere
                            }
                        };
                        var d='M 0 0 C 10 0 10 20 20 20';
                        max_id_svg++;
                        let couleur_lien=this.couleur_des_liens_grandeur;
                        if(this.option_bouton_masquer_liens_grandeur === true){
                            couleur_lien='transparent';
                        }
                        if(table_mere === 'tbl_grandeurs'){
                            couleur='stroke:' + couleur_lien + ';stroke-opacity:0.4';
                            if(nn !== '1'){
                                couleur='stroke:' + couleur_lien + ';stroke-opacity:0.2';
                            }
                        }
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[max_id_svg]={
                            "type" : 'path' ,
                            "id" : max_id_svg ,
                            "id_parent" : max_id_svg - 1 ,
                            "proprietes" : {
                                "id" : max_id_svg ,
                                "d" : d ,
                                "type_element" : 'reference_croisée' ,
                                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                                "id_svg_parent_table" : id_svg_parent_table ,
                                "id_svg_parent_champ" : id_svg_parent_champ ,
                                "id_svg_enfant_table" : id_svg_enfant_table ,
                                "id_svg_enfant_champ" : id_svg_rectangle_du_champ - 1 ,
                                "nom_parent_base" : base_mere ,
                                "nom_parent_table" : table_mere ,
                                "nom_parent_champ" : champ_pere ,
                                "style" : '' + couleur + ';stroke-width:' + (this.#taille_bordure * 3) + ';fill:transparent;stroke-linejoin:round;stroke-linecap:round;'
                            }
                        };
                        a.proprietes.references=table_mere + ',' + champ_pere;
                        this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours].push( {
                                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                                "id_svg_parent_table" : id_svg_parent_table ,
                                "id_svg_parent_champ" : id_svg_parent_champ ,
                                "id_svg_enfant_table" : id_svg_enfant_table ,
                                "id_svg_enfant_champ" : id_svg_rectangle_du_champ - 1 ,
                                "nom_enfant_table" : nom_de_la_table ,
                                "nom_enfant_champ" : nom_du_champ ,
                                "nom_parent_base" : base_mere ,
                                "nom_parent_table" : table_mere ,
                                "nom_parent_champ" : champ_pere ,
                                "id_du_path" : max_id_svg - 1 ,
                                "p1" : [0,0] ,
                                "p2" : [50,50] ,
                                "refe_enfant_droite" : a.proprietes.refe_enfant_droite ,
                                "refe_parent_gauche" : a.proprietes.refe_parent_gauche ,
                                "est_libelle_lien" : a.proprietes.est_libelle_lien
                            } );
                    }else{
                        /* si le champ était déjà lié, il faut modifier le lien existant */
                        if(table_mere === 'tbl_grandeurs'){
                            let couleur_lien=this.couleur_des_liens_grandeur;
                            if(this.option_bouton_masquer_liens_grandeur === true){
                                couleur_lien='transparent';
                            }
                            couleur='stroke:' + couleur_lien + ';stroke-opacity:0.4';
                        }
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path].proprietes['id_svg_parent_champ']=id_svg_parent_champ;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path].proprietes['id_svg_parent_table']=id_svg_parent_table;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path].proprietes['references']=table_mere + ',' + champ_pere;
                        a.proprietes.references=table_mere + ',' + champ_pere;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path + 1].proprietes['id_svg_parent_champ']=id_svg_parent_champ;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path + 1].proprietes['id_svg_parent_table']=id_svg_parent_table;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path + 1].proprietes['references']=table_mere + ',' + champ_pere;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path + 1].proprietes['style']=couleur + ';stroke-width:' + (this.#taille_bordure * 3) + ';fill:transparent;;stroke-linejoin:round;stroke-linecap:round;';
                        for(let l in this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours]){
                            let elem=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][l];
                            if(elem.id_svg_enfant_champ === id_svg_rectangle_du_champ - 1
                                   && elem.id_svg_enfant_table === id_svg_enfant_table
                                   && elem.id_svg_parent_champ === id_svg_parent_champ
                                   && elem.id_svg_parent_table === id_svg_parent_table
                            ){
                                this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][l].refe_enfant_droite=a.proprietes.refe_enfant_droite;
                                this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][l].refe_parent_gauche=a.proprietes.refe_parent_gauche;
                            }
                        }
                    }
                }
            }else{
                /* on a peut être supprimé un lien */
                var j={};
                for(j in this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours]){
                    if(this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j] !== null
                           && this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].id_svg_enfant_champ === id_svg_rectangle_du_champ - 1
                    ){
                        var id_du_path=this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].id_du_path;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path]=null;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_du_path + 1]=null;
                        this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j]=null;
                        break;
                    }
                }
                a.proprietes.references='';
            }
        }
        a.proprietes.longueur_du_champ=document.getElementById( 'che_longueur_genre' ).value.trim();
        a.proprietes.espece_du_champ=document.getElementById( 'chp_espece_genre' ).value.toUpperCase().trim();
        if(![
                    'TEXT',
                    'VARCHAR',
                    'INTEGER',
                    'FLOAT',
                    'DECIMAL',
                    'DATETIME'
                ].includes( a.proprietes.espece_du_champ )
        ){
            return({"__xst" : __xer ,"__xme" : 'l\'espèce du champ doit être TEXT,VARCHAR,INTEGER,FLOAT,DECIMAL,DATETIME'});
        }
        if(a.proprietes.espece_du_champ === ''){
            return({"__xst" : __xer ,"__xme" : 'l\'espèce du champ doit être indiquée'});
        }
        if(a.proprietes.espece_du_champ === 'TEXT' || a.proprietes.espece_du_champ === 'DECIMAL'){
            if(a.proprietes.longueur_du_champ === ''){
                return({"__xst" : __xer ,"__xme" : 'la longueur du champ doit contenir par exemple 10.200 pour un TEXT ou bien 10,5 pour un DECIMAL '});
            }
            if(a.proprietes.espece_du_champ === 'DECIMAL' && a.proprietes.longueur_du_champ.indexOf( ',' ) < 0){
                return({"__xst" : __xer ,"__xme" : 'la longueur du champ doit contenir une virgule pour un décimal'});
            }
            if(a.proprietes.espece_du_champ === 'TEXT' && a.proprietes.longueur_du_champ.indexOf( ',' ) >= 0){
                return({"__xst" : __xer ,"__xme" : 'la longueur du champ ne doit pas contenir une virgule pour un TEXT'});
            }
            if(a.proprietes.espece_du_champ === 'DECIMAL'){
                let tt=a.proprietes.longueur_du_champ.split( ',' );
                if(tt.length !== 2 || !this.__ig1.est_num( tt[0] ) || !this.__ig1.est_num( tt[1] ) || !(tt[1] <= tt[0])){
                    return({"__xst" : __xer ,"__xme" : 'la longueur du champ ne doit contenir qu\'une virgule et 2 chiffres a,b avec b<=a'});
                }
            }
        }
        a.proprietes.non_nulle=document.getElementById( 'che_est_obligatoire_genre' ).checked ? ( '1' ) : ( '0' );
        if(a.proprietes.espece_du_champ === 'VARCHAR'){
            if(a.proprietes.longueur_du_champ.indexOf( '.' ) >= 0 && a.proprietes.non_nulle === '0'){
                return({"__xst" : __xer ,"__xme" : 'un champ varchar nullable de peut avoir une longueur de type a.b'});
            }
        }
        a.proprietes.primary_key=document.getElementById( 'che_est_primaire_genre' ).checked ? ( '1' ) : ( '0' );
        a.proprietes.auto_increment=document.getElementById( 'che_est_incrément_genre' ).checked ? ( '1' ) : ( '0' );
        a.proprietes.a_une_valeur_par_defaut=document.getElementById( 'che_a_init_genre' ).checked ? ( 1 ) : ( 0 );
        a.proprietes.la_valeur_par_defaut_est_caractere=document.getElementById( 'che_init_est_mot_genre' ).checked ? ( '1' ) : ( '0' );
        a.proprietes.valeur_par_defaut=document.getElementById( 'cht_valeur_init_genre' ).value;
        a.proprietes.cht_fonction_init=document.getElementById( 'cht_fonction_init' ).value;
        a.proprietes.cht_fonction_tstchp=document.getElementById( 'cht_fonction_tstchp' ).value;
        a.proprietes.est_pas_cascade_quand_maj=document.getElementById( 'est_pas_cascade_quand_maj' ).checked ? ( 1 ) : ( 0 );
        a.proprietes.decimal_peut_etre_negatif=document.getElementById( 'decimal_peut_etre_negatif' ).checked ? ( 1 ) : ( 0 );
        if(a.proprietes.decimal_peut_etre_negatif === 1 && a.proprietes.espece_du_champ !== 'DECIMAL'){
            return({"__xst" : __xer ,"__xme" : 'la case "dpen" ( décimal peut être négatif ) est cochée alors que le champ n\'est pas décimal'});
        }
        if(a.proprietes.a_une_valeur_par_defaut === 0 && a.proprietes.valeur_par_defaut !== ''){
            return({"__xst" : __xer ,"__xme" : 'la case valeur par défaut n\'est pas cochée'});
        }
        if(a.proprietes.a_une_valeur_par_defaut === 1 && a.proprietes.valeur_par_defaut === ''){
            return({"__xst" : __xer ,"__xme" : 'la valeur par défaut n\'est pas renseignée'});
        }
        if(table_mere !== ''){
            if(champ_pere === ''){
                return({"__xst" : __xer ,"__xme" : 'vous devez spécifier un champ père si vous indiquez une table mère'});
            }
            if(a.proprietes.espece_du_champ !== 'INTEGER'){
                return({"__xst" : __xer ,"__xme" : 'le genre du champ doit être lien éventuellement null'});
            }
        }
        var masquer_champ_dans_svg=document.getElementById( 'masquer_champ_dans_svg' ).checked ? ( 1 ) : ( 0 );
        if(masquer_champ_dans_svg === '1'){
            if(a.proprietes.primary_key === '1' || a.proprietes.auto_increment === '1' || reference_amont_ou_aval === true){
                masquer_champ_dans_svg=0;
            }
        }
        let fonction_pour_liste1=document.getElementById( 'meta_modifier__fonction_pour_liste1' ).value.trim();
        if(fonction_pour_liste1 !== ''){
            /*
              s'il existe une fonction js pour le liste, il faut vérifier qu'on peur la convertir en rev
              hugues
            */
            let tableau_des_commentaires_js=[];
            let obj0=null;
            try{
                let le_parseur=window.acorn.Parser;
                obj0=le_parseur.parse( fonction_pour_liste1 , {"ecmaVersion" : 'latest' ,"sourceType" : 'module' ,"ranges" : false ,"onComment" : tableau_des_commentaires_js} );
            }catch(e){
                return({
                        "__xst" : __xer ,
                        "__xme" : 'le source javascript de la fonction pour liste n\'a pas pu interprétée correctement' + this.__ig1.nl2( e )
                    });
            }
            /* on transforme le ast du js en rev */
            let obj1=this.#objet_conversion_ast_js_vers_rev.traite_ast( obj0.body , tableau_des_commentaires_js , {} );
            if(obj1.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2( e )});
            }
            fonction_pour_liste1=obj1.__xva.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' );
        }
        let suggestion_du_champ=document.getElementById( 'meta_modifier__suggestion_du_champ' ).value.trim();
        if(suggestion_du_champ !== ''){
            let obj1=this.__ig1.__rev1.rev_tm( suggestion_du_champ , true );
            if(obj1.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : 'erreur sur suggestion de champ ' + this.__ig1.nl2()});
            }
        }
        let le_genre=document.getElementById( 'vv_genre1' ).value;
        if(this.__ig1.__liste_des_genres[le_genre].chp_espece_genre.toUpperCase() !== a.proprietes.espece_du_champ.toUpperCase()){
            return({"__xst" : __xer ,"__xme" : 'l\'espèce du genre ne doit pas être différente de l\'espèce du champ ' + this.__ig1.nl2()});
        }
        let description_du_champ=document.getElementById( 'meta_modifier__description_du_champ' ).value.trim();
        let chi_id_parametre=document.getElementById( 'meta_modifier__chi_id_parametre' ).value.trim();
        let libelle_grandeur=document.getElementById( 'meta_modifier__libelle_grandeur' ).value.trim();
        if(table_mere === 'tbl_grandeurs' && (!this.__ig1.est_entier( chi_id_parametre ) || libelle_grandeur === '')){
            return({"__xst" : __xer ,"__xme" : 'chi_id_parametre  et libelle_grandeur  doivent être renseignés pour une grandeur'});
        }
        let obj={
            "masquer_champ_dans_svg" : masquer_champ_dans_svg ,
            "est_pas_cascade_quand_maj" : a.proprietes.est_pas_cascade_quand_maj ,
            "decimal_peut_etre_negatif" : a.proprietes.decimal_peut_etre_negatif ,
            "refe_enfant_droite" : a.proprietes.refe_enfant_droite ,
            "refe_parent_gauche" : a.proprietes.refe_parent_gauche ,
            "est_libelle_lien" : a.proprietes.est_libelle_lien ,
            "nom_bref_du_champ" : document.getElementById( 'meta_modifier__nom_bref_du_champ' ).value ,
            "libelle_du_champ" : document.getElementById( 'meta_modifier__libelle_du_champ' ).value ,
            "entete_distant_du_champ" : a.proprietes.entete_distant_du_champ ,
            "suggestion_du_champ" : suggestion_du_champ ,
            "description_du_champ" : description_du_champ ,
            "fonction_pour_liste1" : fonction_pour_liste1 ,
            "libelle_grandeur" : libelle_grandeur ,
            "chi_id_parametre" : chi_id_parametre ,
            "typologie" : document.getElementById( 'chp_prefixe_genre' ).value ,
            "genre" : document.getElementById( 'vv_genre1' ).value ,
            "reference_externe" : a.reference_externe ,
            "longueur_du_champ" : a.proprietes.longueur_du_champ ,
            "cht_fonction_init" : a.proprietes.cht_fonction_init ,
            "cht_fonction_tstchp" : a.proprietes.cht_fonction_tstchp ,
            "espece_du_champ" : a.proprietes.espece_du_champ
        };
        let obj_donnees_rev_du_champ=this.#corrige_meta_champ( document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'donnees_rev_du_champ' ) , obj , nom_du_champ );
        if(obj_donnees_rev_du_champ.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
        }
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ + 3].contenu=document.getElementById( 'vv_genre1' ).value;
        if(masquer_champ_dans_svg === 1){
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ - 1].proprietes.style='display:none;';
        }else{
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_du_champ - 1].proprietes.style='display:inline;';
        }
        a.proprietes.donnees_rev_du_champ=obj_donnees_rev_du_champ.texte;
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modale_modifier_l_index( mat , d ){
        let nom_de_l_index='';
        let id_svg_conteneur_table=0;
        let id_svg_conteneur_d_index=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'nom_de_l_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_l_index=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_d_index' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_d_index=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let conteneur_d_index=document.getElementById( id_svg_conteneur_d_index );
        var id_element_svg=0;
        var id_svg_de_la_base_en_cours=0;
        var nom_de_la_table='';
        var l=0;
        /* on ne peut pas chercher un tagname #text */
        var lst=conteneur_d_index.getElementsByTagName( 'text' );
        var i=0;
        for( let i=0 ; i < lst.length && id_element_svg === 0 ; i++ ){
            if(lst[i].nodeName.toLowerCase() === 'text' && 'texte_d_index' === lst[i].getAttribute( 'type_element' )){
                var j=0;
                for( let j=0 ; j < lst[i].childNodes.length ; j++ ){
                    if(lst[i].childNodes[j].nodeName.toLowerCase() === '#text'){
                        id_element_svg=parseInt( lst[i].id , 0 );
                        id_svg_de_la_base_en_cours=parseInt( lst[i].getAttribute( 'id_svg_de_la_base_en_cours' ) , 0 );
                        nom_de_la_table=lst[i].getAttribute( 'nom_de_la_table_pour_l_index' );
                        break;
                    }
                }
            }
        }
        if(id_element_svg === 0){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var liste_des_champs_de_l_index='';
        var unique=false;
        let message='';
        var id_svg_rectangle_de_l_index=0;
        var lst=conteneur_d_index.getElementsByTagName( 'rect' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].nodeName.toLowerCase() === 'rect' && 'rectangle_d_index' === lst[i].getAttribute( 'type_element' )){
                id_svg_rectangle_de_l_index=lst[i].getAttribute( 'id' );
                liste_des_champs_de_l_index=document.getElementById( id_svg_rectangle_de_l_index ).getAttribute( 'champs' );
                unique=document.getElementById( id_svg_rectangle_de_l_index ).getAttribute( 'unique' );
                if(lst[i].getAttribute( 'donnees_rev_de_l_index' ) && lst[i].getAttribute( 'donnees_rev_de_l_index' ) !== ''){
                    var obj_matrice_de_l_index=this.__ig1.__rev1.rev_tm( lst[i].getAttribute( 'donnees_rev_de_l_index' ) );
                    if(obj_matrice_de_l_index.__xst === __xsu){
                        for( let k=1 ; k < obj_matrice_de_l_index.__xva.length ; k=obj_matrice_de_l_index.__xva[k][12] ){
                            if(obj_matrice_de_l_index.__xva[k][2] === 'f'){
                                if(obj_matrice_de_l_index.__xva[k][1] === 'meta'){
                                    for( l=k + 1 ; l < obj_matrice_de_l_index.__xva.length ; l=obj_matrice_de_l_index.__xva[l][12] ){
                                        if(obj_matrice_de_l_index.__xva[l][1] === 'message' && obj_matrice_de_l_index.__xva[l][2] === 'f'){
                                            if(obj_matrice_de_l_index.__xva[l][8] == 1){
                                                message=obj_matrice_de_l_index.__xva[l + 1][1].replace( /\\'/ , '\'' ).replace( /\\\\/ , '\\' );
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
        var t='<h1>modifier un index</h1>';
        t+='<hr />';
        t+='<h2>dans le dessin</h2>';
        t+='<h3>changer le nom de l\'index</h3>';
        t+='<input autocapitalize="off" id="nouveau_nom" type="text" value="' + nom_de_l_index + '" />';
        t+='<input id="ancien_nom" type="hidden" value="' + nom_de_l_index + '" />';
        t+='<button class="yy_b1 yy__0" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(changer_le_nom_d_index_de_modale(';
        t+=' id_svg_text(' + id_element_svg + '),';
        t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        t+=' id_svg_rectangle_de_l_index(' + id_svg_rectangle_de_l_index + ')';
        t+=' id_svg_conteneur_d_index(' + id_svg_conteneur_d_index + ')';
        t+=')))" >changer</button>';
        t+='<hr />';
        /*
          champs de l'index
        */
        t+='<h3>changer les champs</h3>';
        t+='<br />liste des champ  : <input type="text" id="liste_des_champs_de_l_index" disabled style="width:100%;" disabled title="' + liste_des_champs_de_l_index + '" value="' + liste_des_champs_de_l_index + '" />';
        t+='<br />';
        t+='<button class="yy_b1 yy__0" rev_clic1="';
        t+='m1(n1(' + this.moi + ')f1(raz_liste_des_champs_de_l_index(';
        t+=' nom_du_champ(\'liste_des_champs_de_l_index\'),';
        t+=')))" >raz</button>';
        t+='<br />';
        var liste_des_champs=[];
        var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'text' );
        for( let i=0 ; i < lst.length ; i++ ){
            if('texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                for( let j=0 ; j < lst[i].childNodes.length ; j++ ){
                    if(lst[i].childNodes[j].nodeName.toLowerCase() === '#text'){
                        liste_des_champs.push( lst[i].childNodes[j].data );
                    }
                }
            }
        }
        for( let i=0 ; i < liste_des_champs.length ; i++ ){
            t+='<button class="yy_b1 yy__3" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(ajouter_un_champ_a_l_index_dans_modale(';
            t+=' nom_du_champ(\'' + liste_des_champs[i] + '\')';
            t+=' null_est_unique(0)';
            t+=')))" >' + liste_des_champs[i] + '</button>';
        }
        t+='<br />avec null_est_unique<br />';
        for( let i=0 ; i < liste_des_champs.length ; i++ ){
            t+='<button class="yy_b1 yy__3" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(ajouter_un_champ_a_l_index_dans_modale(';
            t+=' nom_du_champ(\'' + liste_des_champs[i] + '\')';
            t+=' null_est_unique(1)';
            t+=')))" >' + liste_des_champs[i] + '</button>';
        }
        /*
          unique
        */
        t+='<br />';
        t+='<br />unique  : <input type="checkbox" id="unique" ' + (unique === '1' ? ( 'checked' ) : ( '' )) + ' />';
        /*
          message
        */
        t+='<br />message : <br> <input autocapitalize="off" type="text" id="meta_modifier__message" value="' + message.replace( /"/g , '&quot;' ) + '" style="width:100%;" />';
        t+='<br />';
        t+='<br />';
        t+='<button class="yy_b1 yy__3" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(modifier_un_index_de_modale(';
        t+=' id_svg_rectangle_de_l_index(' + id_svg_rectangle_de_l_index + '),';
        t+=' nom_de_l_index(' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        t+=' nom_de_la_table(' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + ')';
        t+=')))">modifier l\'index</button>';
        t+='<hr />';
        t+='<h3>supprimer l\'index</h3>';
        t+='<div class="yy__0">Veuillez supprimer l\'index dans la base physique avant d\'utiliser de bouton</div>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(supprimer_un_index_dans_rev_de_modale(';
        cmd+=' id_svg_rectangle_de_l_index(' + id_svg_rectangle_de_l_index + '),';
        cmd+=' nom_de_l_index(' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+='  nom_de_la_table(' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" >supprimer</button>';
        t+='<hr />';
        t+='<h2>dans la base physique</h2>';
        /*
        */
        cmd='';
        cmd+='m1(n1(\'' + this.moi + '\'),f1(analyser_l_index(';
        cmd+=' id_svg_rectangle_de_l_index(' + id_svg_rectangle_de_l_index + '),';
        cmd+=' nom_de_l_index(' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=' nom_de_la_table(' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' id_svg_de_la_base_en_cours(' + id_svg_de_la_base_en_cours + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >analyser l\'index</button>';
        t+='<br /><br />';
        /*  */
        cmd='';
        cmd+='m1(n1(\'' + this.moi + '\'),f1(ajouter_un_index_dans_base_de_modale(';
        cmd+=' id_svg_rectangle_de_l_index(' + id_svg_rectangle_de_l_index + '),';
        cmd+=' nom_de_l_index(' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=' nom_de_la_table(' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >ajouter</button>';
        t+='<br /><br />';
        /*  */
        cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(supprimer_un_index_dans_base_de_modale(';
        cmd+=' id_svg_rectangle_de_l_index(' + id_svg_rectangle_de_l_index + '),';
        cmd+=' nom_de_l_index(' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=' nom_de_la_table(' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" >supprimer l\'index</button>';
        this.__ig1.affiche_sous_fenetre1( t );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_en_bdd_le_champ_de_modale( mat , d ){
        let id_element_texte_du_nom_de_champ_svg=0;
        let id_svg_conteneur_table=0;
        let id_svg_rectangle_du_champ=0;
        let nom_du_champ='';
        let nom_de_la_table='';
        let id_bdd_de_la_base_en_cours=0;
        let id_svg_champ_en_cours=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_element_texte_du_nom_de_champ_svg' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_element_texte_du_nom_de_champ_svg=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_rectangle_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_du_champ=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        /*
          si le champ est le dernier de la table, il vaut mieux éviter à cause d'un bug sqlite
        */
        let liste_des_champs=[];
        let lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'text' );
        for( let i=0 ; i < lst.length ; i++ ){
            if('texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                for( let j=0 ; j < lst[i].childNodes.length ; j++ ){
                    if(lst[i].childNodes[j].nodeName.toLowerCase() === '#text'){
                        liste_des_champs.push( lst[i].childNodes[j].data );
                    }
                }
            }
        }
        if(liste_des_champs.length === 0){
            return({"__xst" : __xer ,"__xme" : ' pas de champ trouvé '});
        }
        if(liste_des_champs[liste_des_champs.length - 1] === nom_du_champ){
            this.__ig1.fermer_la_sous_fenetre();
            return({"__xst" : __xer ,"__xme" : ' Veuillez déplacer de champ car il est en dernière position'});
        }
        let source_sql='ALTER TABLE ' + nom_de_la_table + ' DROP COLUMN ' + nom_du_champ + ';';
        let cmd='';
        cmd+='pm1(m1(n1(' + this.moi + '),f1(executer_sql3(';
        cmd+=' id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + '),';
        cmd+=' contexte(supprimer_en_bdd_le_champ)';
        /*
        */
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+='))))';
        let obj={"__xac" : cmd ,"__xva" : {"source_sql" : source_sql ,"operation_table" : 'supprimer_en_bdd_le_champ'}};
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_le_champ_parent_du_champ( mat , d ){
        let zone_select='';
        let zone_cible='';
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone_select' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_select=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_cible' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_cible=mat[i + 1][1];
            }
        }
        if(zone_cible !== '' && zone_select !== ''){
            document.getElementById( zone_cible ).value=document.getElementById( zone_select ).value;
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    lister_les_champs_de_la_table( mat , d ){
        let zone_select='';
        let zone_cible='';
        let zone_liste_des_champs='';
        let zone_champ_parent='';
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'zone_select' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_select=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_cible' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_cible=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_liste_des_champs' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_liste_des_champs=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_champ_parent' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_champ_parent=mat[i + 1][1];
            }
        }
        let valeur_champ_parent=document.getElementById( zone_champ_parent ).value;
        if(zone_liste_des_champs !== '' && zone_cible !== '' && zone_select !== ''){
            document.getElementById( zone_cible ).value=document.getElementById( zone_select ).value;
            document.getElementById( zone_liste_des_champs ).innerHTML='';
            document.getElementById( zone_champ_parent ).value='';
            if(document.getElementById( zone_select ).value !== ''){
                let chi_id_base=document.getElementById( zone_select ).options[document.getElementById( zone_select ).selectedIndex].getAttribute( 'data-chi_id_base' );
                let num_base_en_cours=parseInt( this.#id_bdd_de_la_base_en_cours , 10 );
                let num_base=parseInt( chi_id_base , 10 );
                if(num_base_en_cours === num_base){
                    document.getElementById( 'base_mère' ).value='';
                }else{
                    document.getElementById( 'base_mère' ).value=num_base;
                }
                let mat1=this.#arbre[chi_id_base].matrice;
                let sel01='';
                let l01=mat1.length;
                for( let i=1 ; i < l01 ; i=mat1[i][12] ){
                    if(mat1[i][1] === 'créer_table'){
                        for( let j=i + 1 ; j < l01 ; j=mat1[j][12] ){
                            if(mat1[j][1] === 'nom_de_la_table' && mat1[j][2] === 'f' && mat1[j][8] === 1 && mat1[j + 1][2] === 'c'){
                                if(mat1[j + 1][1] === document.getElementById( zone_cible ).value){
                                    for( let k=j ; k < l01 ; k=mat1[k][12] ){
                                        if(mat1[k][1] === 'champs' && mat1[k][2] === 'f'){
                                            for( let l=k + 1 ; l < l01 ; l=mat1[l][12] ){
                                                if(mat1[l][1] === 'champ' && mat1[l][2] === 'f'){
                                                    for( let m=l + 1 ; m < l01 ; m=mat1[m][12] ){
                                                        if(mat1[m][1] === 'nom_du_champ' && mat1[m][2] === 'f' && mat1[m][8] === 1 && mat1[m + 1][2] === 'c'){
                                                            sel01+='<option value="' + mat1[m + 1][1] + '" ' + (valeur_champ_parent === mat1[m + 1][1] ? ( ' selected="true" ' ) : ( '' )) + '>' + mat1[m + 1][1] + '</option>';
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    break;
                                }
                            }
                        }
                    }
                }
                if(sel01 !== ''){
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(selectionner_le_champ_parent_du_champ(';
                    cmd+=' zone_select(vv_champ_parent),';
                    cmd+=' zone_cible(' + zone_champ_parent + '),';
                    cmd+=')))';
                    document.getElementById( zone_liste_des_champs ).innerHTML='<select id="vv_champ_parent" rev_change1="' + cmd + '"><option value=""></option>' + sel01 + '</select>';
                }
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_un_genre( mat , d ){
        let zone_select='';
        let contexte_action_champ_modifier=0;
        let nom_de_la_table='';
        let zone_champ_primary_key='';
        let zone_du_nom='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'zone_select' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_select=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_du_nom' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_du_nom=mat[i + 1][1];
            }else if(mat[i][1] === 'contexte_action_champ_modifier' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                contexte_action_champ_modifier=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(zone_select === ''){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        let ref_zone_select=document.getElementById( zone_select );
        let ref_option_en_cours=ref_zone_select.options[ref_zone_select.selectedIndex];
        let data_genre=JSON.parse( ref_option_en_cours.getAttribute( 'data-genre' ) );
        for(let i in data_genre){
            try{
                let aa=document.getElementById( i );
                if(aa !== null
                       && (aa.tagName.toLowerCase() === 'input'
                           || aa.tagName.toLowerCase() === 'select'
                           || aa.tagName.toLowerCase() === 'textarea')
                ){
                    let type_de_input='text';
                    try{
                        type_de_input=aa.type.toLowerCase();
                    } catch {}
                    if(type_de_input === 'checkbox'){
                        aa.checked=data_genre[i];
                    }else{
                        if(data_genre[i] === null){
                            aa.value='';
                        }else{
                            aa.value=data_genre[i];
                        }
                    }
                }
            } catch {}
        }
        if(contexte_action_champ_modifier === 0){
            /* création du champ */
            let valeur_du_champ=document.getElementById( zone_du_nom ).value;
            if(valeur_du_champ.length === 0){
                valeur_du_champ=data_genre.chp_prefixe_genre + '_';
            }else if(valeur_du_champ.length === 4){
                valeur_du_champ=data_genre.chp_prefixe_genre + '_';
            }else if(valeur_du_champ.length >= 4){
                if(valeur_du_champ.substr( 0 , 3 ) === data_genre.chp_prefixe_genre){
                }else{
                    valeur_du_champ=data_genre.chp_prefixe_genre + '_' + valeur_du_champ.substr( 4 );
                }
            }else{
            }
            if(valeur_du_champ.length === 4){
                if(nom_de_la_table.substr( 0 , 4 ) === 'tbl_'){
                    valeur_du_champ=valeur_du_champ + 'xxxx_' + nom_de_la_table.substr( 4 , nom_de_la_table.length - 5 );
                }
            }
            document.getElementById( zone_du_nom ).value=valeur_du_champ;
            document.getElementById( zone_du_nom ).select();
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modifier_nom_xxx_du_champ( mat , d ){
        let nom_de_la_zone='';
        let nom_du_champ='';
        let meta_champ='';
        let mode='';
        let methode='';
        let zone_du_champ='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'nom_de_la_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_zone=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'meta_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                meta_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'mode' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                mode=mat[i + 1][1];
            }else if(mat[i][1] === 'zone_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                zone_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'methode' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                methode=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        if(mode === 'nouveau_champ' && nom_de_la_zone !== ''){
            if(zone_du_champ !== ''){
                nom_du_champ=document.getElementById( zone_du_champ ).value;
                if(meta_champ === 'bref'){
                    let tab=nom_du_champ.split( '_' );
                    if(meta_champ === 'bref'){
                        if(tab.length >= 2){
                            tab.splice( 0 , 1 );
                        }
                        if(tab.length >= 2){
                            tab.splice( tab.length - 1 , 1 );
                        }
                        try{
                            document.getElementById( nom_de_la_zone ).value=tab.join( ' ' );
                        } catch {}
                    }
                }
            }
        }else{
            if(nom_de_la_zone !== '' && nom_du_champ !== ''){
                let nom_bref_du_champ='';
                let tab=nom_du_champ.split( '_' );
                if(tab[0].length === 3){
                    if(tab.length >= 2){
                        tab.splice( 0 , 1 );
                    }
                    if(tab.length >= 2){
                        tab.splice( tab.length - 1 , 1 );
                    }
                    nom_bref_du_champ=tab.join( ' ' );
                }else{
                    nom_bref_du_champ=nom_du_champ.replace( /_d_/g , ' d\'' ).replace( /_/g , ' ' );
                }
                if(meta_champ === 'bref'){
                    let nom_a_renseigner='';
                    for( let i=0 ; i < nom_bref_du_champ.length ; i++ ){
                        if(nom_bref_du_champ[i] >= 'A' && nom_bref_du_champ[i] <= 'Z'){
                            nom_a_renseigner+=' ' + nom_bref_du_champ[i].toLowerCase();
                        }else{
                            nom_a_renseigner+=nom_bref_du_champ[i];
                        }
                    }
                    try{
                        document.getElementById( nom_de_la_zone ).value=nom_a_renseigner;
                    }catch(e){}
                }else if(meta_champ === 'abrege'){
                    let nom_court_de_la_table='';
                    if(nom_de_la_table.substr( nom_de_la_table.length - 1 , 1 ) === 's'){
                        nom_de_la_table=nom_de_la_table.substr( 0 , nom_de_la_table.length - 1 );
                    }
                    let tabt=nom_de_la_table.split( '_' );
                    if(tabt[0].length === 3){
                        if(tabt.length >= 2){
                            tabt.splice( 0 , 1 );
                        }
                        if(tabt.length >= 2){
                            tabt.splice( tab.length - 1 , 1 );
                        }
                        nom_court_de_la_table=tabt.join( ' ' );
                    }else{
                        nom_court_de_la_table=nom_de_la_table.replace( /_d_/g , ' d\'' ).replace( /_/g , ' ' );
                    }
                    if(methode === 'de_la'){
                        try{
                            document.getElementById( nom_de_la_zone ).value=nom_bref_du_champ + ' de la ' + nom_court_de_la_table;
                        }catch(e){}
                    }else if(methode === 'de_l'){
                        try{
                            document.getElementById( nom_de_la_zone ).value=nom_bref_du_champ + ' de l\'' + nom_court_de_la_table;
                        }catch(e){}
                    }else{
                        try{
                            document.getElementById( nom_de_la_zone ).value=nom_bref_du_champ + ' du ' + nom_court_de_la_table;
                        }catch(e){}
                    }
                }
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modale_modifier_le_champ( mat , d ){
        let id_svg_conteneur_table=0;
        let id_svg_champ_en_cours=0;
        let nom_du_champ='';
        let nom_de_la_table='';
        let vv_chi_id_projet=1;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'vv_chi_id_projet' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                vv_chi_id_projet=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let conteneur_de_champ=document.getElementById( id_svg_champ_en_cours );
        var id_element_texte_du_nom_de_champ_svg=0;
        var j=0;
        var k=0;
        var l=0;
        /* on ne peut pas chercher un tagname #text */
        var lst=conteneur_de_champ.getElementsByTagName( '*' );
        let les_meta_rev='';
        for( let i=0 ; i < lst.length && id_element_texte_du_nom_de_champ_svg === 0 ; i++ ){
            if(lst[i].nodeName.toLowerCase() === 'text' && 'texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                for( j=0 ; j < lst[i].childNodes.length ; j++ ){
                    if(lst[i].childNodes[j].nodeName.toLowerCase() === '#text'){
                        id_element_texte_du_nom_de_champ_svg=parseInt( lst[i].id , 0 );
                        nom_de_la_table=lst[i].getAttribute( 'nom_de_la_table' );
                        break;
                    }
                }
            }else if(lst[i].nodeName.toLowerCase() === 'rect' && 'rectangle_de_champ' === lst[i].getAttribute( 'type_element' )){
                les_meta_rev=lst[i].getAttribute( 'donnees_rev_du_champ' );
            }
        }
        if(id_element_texte_du_nom_de_champ_svg === 0){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var t='';
        t+='<h4>modification champ "' + nom_du_champ + '" de la table "' + nom_de_la_table + '"</h4>';
        t+='<button class="yy_b1 yy__1" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(modale_gerer_la_table(';
        t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + '),';
        t+=' id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + ')';
        t+=')))';
        t+='">éditer la table</button>';
        t+='<div class="" id="zone_message_modifier_un_champ"></div>';
        t+='<hr />';
        /*
          =====================================================================================================
        */
        t+='<h3>changer le nom de champ</h3>';
        t+='<input id="nouveau_nom" class="yy_input1" type="text" value="' + nom_du_champ + '" autocapitalize="off" aria-autocomplete="list" />';
        t+='<input id="ancien_nom" class="yy_input1" type="hidden" value="' + nom_du_champ + '" autocapitalize="off" />';
        let f='';
        f+='m1(n1(' + this.moi + '),f1(changer_le_nom_de_champ_de_modale(';
        f+=' id_svg_text(' + id_element_texte_du_nom_de_champ_svg + '),';
        f+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + '),';
        f+=' id_svg_conteneur_table(\'' + id_svg_conteneur_table + '\')';
        f+=' nom_de_la_table(\'' + nom_de_la_table + '\')';
        f+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + f + '" >changer en base et sur le schema</button>';
        f='';
        f+='m1(n1(' + this.moi + '),f1(changer_le_nom_de_champ_de_modale_sur_le_schema(';
        f+=' id_svg_text(' + id_element_texte_du_nom_de_champ_svg + '),';
        f+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + '),';
        f+=' id_svg_conteneur_table(\'' + id_svg_conteneur_table + '\')';
        f+=' nom_de_la_table(\'' + nom_de_la_table + '\')';
        f+=')))';
        t+='<button class="yy_b1 yy__0" rev_clic1="' + f + '" >changer sur le schema uniquement</button>';
        t+='<hr />';
        /*
          =====================================================================================================
        */
        var id_svg_rectangle_du_champ=0;
        var lst=conteneur_de_champ.getElementsByTagName( 'rect' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].nodeName.toLowerCase() === 'rect' && 'rectangle_de_champ' === lst[i].getAttribute( 'type_element' )){
                id_svg_rectangle_du_champ=lst[i].getAttribute( 'id' );
                break;
            }
        }
        var espece_du_champ=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'espece_du_champ' ).toUpperCase();
        var longueur_du_champ=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'longueur_du_champ' );
        var primary_key=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'primary_key' ) === '1';
        var auto_increment=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'auto_increment' ) === '1';
        var non_nulle=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'non_nulle' ) === '1';
        var a_une_valeur_par_defaut=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'a_une_valeur_par_defaut' ) === '1';
        var la_valeur_par_defaut_est_caractere=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'la_valeur_par_defaut_est_caractere' ) === '1';
        var valeur_par_defaut=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'valeur_par_defaut' );
        var base_mere='';
        var table_mere='';
        var champ_pere='';
        if(les_meta_rev.indexOf( 'reference_externe(' ) >= 0){
            let o1=this.__ig1.__rev1.rev_tm( les_meta_rev );
            if(o1.__xst === __xsu){
                let tab1=o1.__xva;
                let l02=tab1.length;
                for( let i=0 ; i < l02 ; i++ ){
                    if(tab1[i][1] === 'reference_externe' && tab1[i][2] === 'f' && tab1[i][8] === 3){
                        base_mere=tab1[i + 1][1];
                        table_mere=tab1[i + 2][1];
                        champ_pere=tab1[i + 3][1];
                    }
                }
            }
        }
        var references=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'references' );
        if(references !== null && references !== ''){
            references=references.split( ',' );
            table_mere=references[0];
            champ_pere=references[1];
        }
        var donnees_rev_du_champ=document.getElementById( id_svg_rectangle_du_champ ).getAttribute( 'donnees_rev_du_champ' );
        let obj_donnees_rev_du_champ=this.#corrige_meta_champ( donnees_rev_du_champ , {"espece_du_champ" : espece_du_champ} , nom_du_champ );
        if(obj_donnees_rev_du_champ.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
        }
        let typologie=obj_donnees_rev_du_champ.typologie;
        let genre=obj_donnees_rev_du_champ.genre;
        let nom_bref_du_champ=obj_donnees_rev_du_champ.nom_bref_du_champ;
        let libelle_du_champ=obj_donnees_rev_du_champ.libelle_du_champ;
        let entete_distant_du_champ=obj_donnees_rev_du_champ.entete_distant_du_champ;
        let suggestion_du_champ=obj_donnees_rev_du_champ.suggestion_du_champ;
        let description_du_champ=obj_donnees_rev_du_champ.description_du_champ;
        let fonction_pour_liste1=obj_donnees_rev_du_champ.fonction_pour_liste1;
        let libelle_grandeur=obj_donnees_rev_du_champ.libelle_grandeur;
        let chi_id_parametre=obj_donnees_rev_du_champ.chi_id_parametre;
        let masquer_champ_dans_svg=obj_donnees_rev_du_champ.masquer_champ_dans_svg;
        let est_pas_cascade_quand_maj=obj_donnees_rev_du_champ.est_pas_cascade_quand_maj;
        let decimal_peut_etre_negatif=obj_donnees_rev_du_champ.decimal_peut_etre_negatif;
        let refe_enfant_droite=obj_donnees_rev_du_champ.refe_enfant_droite;
        let refe_parent_gauche=obj_donnees_rev_du_champ.refe_parent_gauche;
        let est_libelle_lien=obj_donnees_rev_du_champ.est_libelle_lien;
        let cht_fonction_init=obj_donnees_rev_du_champ.cht_fonction_init;
        let cht_fonction_tstchp=obj_donnees_rev_du_champ.cht_fonction_tstchp;
        longueur_du_champ=obj_donnees_rev_du_champ.longueur_du_champ;
        t+='<h2>changer les éléments du champ</h2>';
        t+='<br />';
        t+='<label class="yy_lib1">';
        t+='genre : ';
        let l_option='';
        let texte__liste_des_genres='';
        let genre_courant='';
        let tableau_des_genres=[];
        for(let i in this.__ig1.__liste_des_genres){
            l_option='';
            l_option+='<option';
            if(genre == this.__ig1.__liste_des_genres[i].chi_id_genre){
                l_option+=' selected="true"';
            }
            l_option+=' value="' + this.__ig1.__liste_des_genres[i].chi_id_genre + '"';
            l_option+=' data-genre="' + this.__ig1.fi2( JSON.stringify( this.__ig1.__liste_des_genres[i] ) ) + '"';
            if(this.__ig1.__liste_des_genres[i].chi_id_genre === 2){
                l_option+=' style="background:red;color:white;"';
            }else if(this.__ig1.__liste_des_genres[i].chi_id_genre === 5 || this.__ig1.__liste_des_genres[i].chi_id_genre === 25){
                l_option+=' style="background:purple;color:white;"';
            }else if(this.__ig1.__liste_des_genres[i].chi_id_genre === 14
                   || this.__ig1.__liste_des_genres[i].chi_id_genre === 15
                   || this.__ig1.__liste_des_genres[i].chi_id_genre === 16
            ){
                l_option+=' style="background:lime;color:white;"';
            }else if(this.__ig1.__liste_des_genres[i].chp_espece_genre === 'VARCHAR'){
                l_option+=' style="background:yellow;color:black;"';
            }else if(this.__ig1.__liste_des_genres[i].chp_espece_genre === 'TEXT'){
                l_option+=' style="background:blue;color:white;"';
            }else if(this.__ig1.__liste_des_genres[i].chp_espece_genre === 'INTEGER'){
                l_option+=' style="background:hotpink;color:black;"';
            }
            l_option+='>(' + this.__ig1.__liste_des_genres[i].chi_id_genre + ') ';
            l_option+=this.__ig1.__liste_des_genres[i].chp_nom_genre;
            l_option+='</option>';
            tableau_des_genres.push( [this.__ig1.__liste_des_genres[i].che_ordre_genre,l_option] );
        }
        tableau_des_genres.sort( function( a , b ){
                return(a[0] - b[0]);
        } );
        for( let i=0 ; i < tableau_des_genres.length ; i++ ){
            texte__liste_des_genres+=tableau_des_genres[i][1];
        }
        /*
        */
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(selectionner_un_genre(';
        cmd+=' zone_select(vv_genre1),';
        cmd+=' contexte_action_champ_modifier(1),';
        cmd+=')))';
        t+='<select id="vv_genre1" rev_change1="' + cmd + '" style="width:10em;">' + texte__liste_des_genres + '</select>';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='espece<input id="chp_espece_genre" type="text" maxlength="32" size="7" value="' + espece_du_champ.toUpperCase() + '" autocapitalize="off" aria-autocomplete="list"  class="yy_input1" style="width:6em;" />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='longueur';
        t+='<input';
        t+=' id="che_longueur_genre" type="text" maxlength="32" size="7"  value="' + longueur_du_champ + '" class="yy_input1" style="width:6em;" autocapitalize="off" aria-autocomplete="list"';
        t+=' title="x,y pour DECIMAL,\nlng.nb car pour TEXT,\nlng.nb car min pour TEXT" />';
        t+='<button class="yy_b1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(che_longueur_genre),valeur(valeur_constante(32)))))">32</button>';
        t+='<button class="yy_b1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(che_longueur_genre),valeur(valeur_constante(\'17,2\')))))">17,2</button>';
        t+='<button class="yy_b1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(che_longueur_genre),valeur(valeur_constante(\'3.200\')))))">3.200</button>';
        t+='<button class="yy_b1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(che_longueur_genre),valeur(valeur_constante(\'64.2\')))))">64.2</button>';
        if(longueur_du_champ !== null && longueur_du_champ !== ''){
            t+='<button class="yy_b1 yy__1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(che_longueur_genre),valeur(valeur_constante(\'' + longueur_du_champ + '\')))))">' + longueur_du_champ + '</button>';
        }
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='bdd mère:';
        t+='<input id="base_mère" type="text" maxlength="3" size="3" value="' + base_mere + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:2em;" />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='tbl mère:<input id="table_mère" type="text" maxlength="64" size="10" value="' + table_mere + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:6em;" />';
        /*
        */
        let sel='';
        for(let id_base in this.#arbre){
            let mat1=this.#arbre[id_base].matrice;
            l01=mat1.length;
            for( let i=1 ; i < l01 ; i=mat1[i][12] ){
                if(mat1[i][1] === 'créer_table'){
                    for( let j=i + 1 ; j < l01 ; j=mat1[j][12] ){
                        if(mat1[j][1] === 'nom_de_la_table' && mat1[j][2] === 'f' && mat1[j][8] === 1 && mat1[j + 1][2] === 'c'){
                            sel+='<option ';
                            sel+=' data-chi_id_base="' + id_base + '" ';
                            sel+=' value="' + mat1[j + 1][1] + '"';
                            sel+='' + (table_mere === mat1[j + 1][1] ? ( ' selected="true" ' ) : ( '' )) + '';
                            sel+='>';
                            sel+='(' + id_base + ')' + mat1[j + 1][1] + '';
                            sel+='</option>';
                        }
                    }
                }
            }
        }
        if(sel !== ''){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(';
            cmd+=' lister_les_champs_de_la_table(';
            cmd+='  zone_select(vv_table_parente),';
            cmd+='  zone_cible(table_mère),';
            cmd+='  zone_liste_des_champs(vv_liste_des_champs_pere),';
            cmd+='  zone_champ_parent(champ_père),';
            cmd+=' )';
            cmd+='))';
            t+='<label class="yy_lib1">';
            t+='jj : <select id="vv_table_parente" rev_change1="' + cmd + '" style="width:10em;"><option value=""></option>' + sel + '</select>';
            t+='</label>';
        }
        t+='</label>';
        /*  */
        t+='<label class="yy_lib1">';
        t+='chp père : <input id="champ_père" type="text" maxlength="64" size="10" value="' + champ_pere + '" autocapitalize="off" class="yy_input1" style="width:11em;" />';
        t+='<span id="vv_liste_des_champs_pere"></span>';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='primary key : <input type="checkbox" id="che_est_primaire_genre" ' + (primary_key === true ? ( 'checked' ) : ( '' )) + ' />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='non nulle : <input type="checkbox" id="che_est_obligatoire_genre" ' + (non_nulle === true ? ( 'checked' ) : ( '' )) + ' />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='auto increment : <input type="checkbox" id="che_est_incrément_genre" ' + (auto_increment === true ? ( 'checked' ) : ( '' )) + ' />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='pas cascade quand maj : <input type="checkbox" id="est_pas_cascade_quand_maj" ' + (est_pas_cascade_quand_maj === 1 ? ( 'checked' ) : ( '' )) + ' />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='<abbr title="decimal peut etre negatif">dpen : </abbr> <input type="checkbox" id="decimal_peut_etre_negatif" ' + (decimal_peut_etre_negatif === 1 ? ( 'checked' ) : ( '' )) + '  title="decimal peut etre negatif" />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='a une valeur par défaut : <input id="che_a_init_genre" type="checkbox"  ' + (a_une_valeur_par_defaut ? ( 'checked="true"' ) : ( '' )) + '/>';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='type caractère <input id="che_init_est_mot_genre" type="checkbox" ' + (la_valeur_par_defaut_est_caractere ? ( 'checked="true"' ) : ( '' )) + ' />';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='valeur : <input id="cht_valeur_init_genre" type="text" value="' + valeur_par_defaut.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '" autocapitalize="off" class="yy_input1" style="width:11em;" /> ';
        t+='<div style="display:flex;flex-wrap:wrap;font-size:0.8em;">';
        t+=' <button class="yy_b1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(cht_valeur_init_genre),valeur(valeur_constante(NULL)))))">NULL</button>';
        t+=' <span>"CURRENT_TIMESTAMP"</span> , <span>"CURRENT_TIME"</span> , <span>"CURRENT_DATE"</span>';
        t+='</div></label>';
        /* ========================================================= */
        t+='<br /><b>meta</b>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='typologie : ';
        t+='<select id="chp_prefixe_genre" style="width:10em;">';
        /* typologie */
        t+='<option value="chi" ' + (typologie === 'chi' ? ( ' selected' ) : ( '' )) + '>index entier (chi) integer[n]</option>';
        t+='<option value="cht" ' + (typologie === 'cht' ? ( ' selected' ) : ( '' )) + '>texte (cht) text</option>';
        t+='<option value="che" ' + (typologie === 'che' ? ( ' selected' ) : ( '' )) + '>entier (che) integer[n]</option>';
        t+='<option value="chx" ' + (typologie === 'chx' ? ( ' selected' ) : ( '' )) + '>référence croisée (chx) integer[n]</option>';
        t+='<option value="chp" ' + (typologie === 'chp' ? ( ' selected' ) : ( '' )) + '>phrase (chp) varchar(n)</option>';
        t+='<option value="chd" ' + (typologie === 'chd' ? ( ' selected' ) : ( '' )) + '>date heure (chd) text(23) YYYY-MM-DD HH:MM:SS.SSS</option>';
        t+='<option value="chc" ' + (typologie === 'chc' ? ( ' selected' ) : ( '' )) + '>couleur</option>';
        t+='<option value="chn" ' + (typologie === 'chn' ? ( ' selected' ) : ( '' )) + '>numérique (chn) float</option>';
        t+='<option value="chu" ' + (typologie === 'chu' ? ( ' selected' ) : ( '' )) + '>choix unique (chu) integer(n)</option>';
        t+='<option value="chm" ' + (typologie === 'chm' ? ( ' selected' ) : ( '' )) + '>choix multiple (chm) text</option>';
        t+='<option value="cho" ' + (typologie === 'cho' ? ( ' selected' ) : ( '' )) + '>mot (cho) character(n)</option>';
        t+='<option value="cha" ' + (typologie === 'cha' ? ( ' selected' ) : ( '' )) + '>date character(10)</option>';
        t+='<option value="chh" ' + (typologie === 'chh' ? ( ' selected' ) : ( '' )) + '>heure character(8)</option>';
        t+='<option value="chb" ' + (typologie === 'chb' ? ( ' selected' ) : ( '' )) + '>blob (chb) blob</option>';
        t+='</select>';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='nom bref : ';
        t+='<input type="text" id="meta_modifier__nom_bref_du_champ" value="' + nom_bref_du_champ.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:10em;" />';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_nom_xxx_du_champ(';
        cmd+=' nom_de_la_zone(meta_modifier__nom_bref_du_champ),';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' meta_champ(bref)';
        cmd+=' nom_de_la_table(' + nom_de_la_table + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >construire le nom</button>';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='libelle : ';
        t+='<input type="text" id="meta_modifier__libelle_du_champ" value="' + libelle_du_champ.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:20em;" />';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_nom_xxx_du_champ(';
        cmd+=' nom_de_la_zone(meta_modifier__libelle_du_champ),';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' meta_champ(abrege)';
        cmd+=' methode(de_la)';
        cmd+=' nom_de_la_table(' + nom_de_la_table + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >nom "de la" </button>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_nom_xxx_du_champ(';
        cmd+=' nom_de_la_zone(meta_modifier__libelle_du_champ),';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' meta_champ(abrege)';
        cmd+=' methode(du)';
        cmd+=' nom_de_la_table(' + nom_de_la_table + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >nom "du" </button>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_nom_xxx_du_champ(';
        cmd+=' nom_de_la_zone(meta_modifier__libelle_du_champ),';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' meta_champ(abrege)';
        cmd+=' methode(de_l)';
        cmd+=' nom_de_la_table(' + nom_de_la_table + ')';
        cmd+=')))';
        var cmd='';
        cmd+='m1(n1(__fnt1),f1(copier_contenu_de_champ1_dans_champ_2(';
        cmd+=' champ1(meta_modifier__nom_bref_du_champ),';
        cmd+=' champ2(meta_modifier__libelle_du_champ),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >copier nom bref</button>';
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='suggestions : ';
        t+='<input type="text" id="meta_modifier__suggestion_du_champ" value="' + suggestion_du_champ.replace( /"/g , '&quot;' ) + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:19em;" />';
        t+="0,'a\\'b\"c\\\\d`e' , \"a'b\\\"c\\\\d`e\" , `a'b\"c\\\\d\\`e`";
        t+='</label>';
        /*
        */
        t+='<label class="yy_lib1">';
        t+='libelle grandeur : <input type="text" id="meta_modifier__libelle_grandeur" value="' + libelle_grandeur.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:10em;" />';
        t+='</label>';
        /*
        */
        t+=' , id paramètre : <input type="text" id="meta_modifier__chi_id_parametre" value="' + chi_id_parametre + '" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:5em;" />';
        /*  */
        t+='<br />est libelle lien : <input type="checkbox" id="est_libelle_lien" ' + (est_libelle_lien === 1 ? ( 'checked' ) : ( '' )) + ' />';
        t+=' , entete distant : ';
        t+='<input type="text" id="meta_modifier__entete_distant_du_champ" value="' + entete_distant_du_champ.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '" autocapitalize="off" aria-autocomplete="list" aria-autocomplete="list" class="yy_input1" style="width:10em;" />';
        t+='<button class="yy_svg1 yy__0 rev_b_ctxt" rev_clic1="m1(n1(__fnt1),f1(vider_la_zone(zone_source(meta_modifier__entete_distant_du_champ))))" title="vider la zone" >' + this.__ig1.les_svg.ensemble_vide + '</button>';
        t+='<br />masquer : ';
        t+='<input type="checkbox" id="masquer_champ_dans_svg" ' + (masquer_champ_dans_svg === 1 ? ( 'checked' ) : ( '' )) + ' />';
        t+=' , refe_enfant_droite : <input type="checkbox" id="refe_enfant_droite" ' + (refe_enfant_droite === 1 ? ( 'checked' ) : ( '' )) + ' />';
        t+=' , refe_parent_gauche : <input type="checkbox" id="refe_parent_gauche" ' + (refe_parent_gauche === 1 ? ( 'checked' ) : ( '' )) + ' />';
        t+='<br />';
        /*  */
        /* ========================================================= */
        let cht_fonction_init_js='';
        if(cht_fonction_init !== ''){
            let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( cht_fonction_init , {} );
            if(obj1.__xst === __xsu){
                cht_fonction_init_js=obj1.__xva;
            }else{
                return({"__xst" : __xer ,"__xme" : 'erreur de convertion de la fonction d\'initialisation de rev vers js' + this.__ig1.nl2()});
            }
        }
        t+='<details><summary style="font-weight: bold;' + (cht_fonction_init !== '' ? ( 'color:red;' ) : ( '' )) + '">fonction d\'initialisation</summary>';
        t+='rev : ';
        t+='<textarea id="cht_fonction_init" rows="4" cols="20" autocapitalize="off">' + cht_fonction_init.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + '</textarea>';
        t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(x_ecran_rev_vers_js1),f1(rev_vers_js1(zone_source(cht_fonction_init),zone_resultat(cht_fonction_init_js))))" title="convertir de rev vers js" >↧rev->js↧</button>';
        t+='<button class="yy_b1 yy__1" rev_clic1="m1(n1(x_ecran_rev_vers_js1),f1(js_vers_rev1(zone_source(cht_fonction_init_js),zone_resultat(cht_fonction_init),normaliser_le_rev(1))))" title="convertir de js vers rev" >↥js-&gt;rev↥</button>';
        t+='js : ';
        t+='<textarea id="cht_fonction_init_js" rows="4" cols="20" autocapitalize="off">' + cht_fonction_init_js.replace( />/g , '&gt;' ).replace( /</g , '&lt;' ) + '</textarea>';
        t+='<pre>par exemple :\ndate_maintenant1();\nheure_maintenant1()</pre>';
        t+='</details>';
        /* ========================================================= */
        let cht_fonction_tstchp_js='';
        if(cht_fonction_tstchp !== ''){
            let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( cht_fonction_tstchp , {} );
            if(obj1.__xst === __xsu){
                cht_fonction_tstchp_js=obj1.__xva;
            }else{
                return({"__xst" : __xer ,"__xme" : 'erreur de convertion de la fonction d\'initialisation de rev vers js' + this.__ig1.nl2()});
            }
        }
        t+='<details><summary style="font-weight: bold;' + (cht_fonction_tstchp !== '' ? ( 'color:red;' ) : ( '' )) + '">fonction test unitaire</summary>';
        t+='rev : ';
        t+='<textarea id="cht_fonction_tstchp" rows="4" cols="20" autocapitalize="off">' + cht_fonction_tstchp.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + '</textarea>';
        t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(x_ecran_rev_vers_js1),f1(rev_vers_js1(zone_source(cht_fonction_tstchp),zone_resultat(cht_fonction_tstchp_js))))" title="convertir de rev vers js" >↧rev->js↧</button>';
        t+='<button class="yy_b1 yy__1" rev_clic1="m1(n1(x_ecran_rev_vers_js1),f1(js_vers_rev1(zone_source(cht_fonction_tstchp_js),zone_resultat(cht_fonction_tstchp),normaliser_le_rev(1))))" title="convertir de js vers rev" >↥js-&gt;rev↥</button>';
        t+='js : ';
        t+='<textarea id="cht_fonction_tstchp_js" rows="4" cols="20" autocapitalize="off">' + cht_fonction_tstchp_js.replace( />/g , '&gt;' ).replace( /</g , '&lt;' ) + '</textarea>';
        t+='<pre>if(tup.chn_xxx_yyy <= 0){\r\n throw new Error( \'doit être > 0\' );\r\n}</pre>';
        t+='</details>';
        /* ========================================================= */
        t+='<details><summary style="font-weight: bold;' + (description_du_champ !== '' ? ( 'color:red;' ) : ( '' )) + '">description du champ</summary>';
        if(description_du_champ !== ''){
            if(description_du_champ.substr( 0 , 1 ) === "'"){
                description_du_champ=description_du_champ.substr( 1 , description_du_champ.length - 2 );
                description_du_champ=description_du_champ.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' );
            }else{
                return({"__xst" : __xer ,"__xme" : "erreur sur la description du champ"});
            }
        }
        t+='<textarea rows="3" cols="50" id="meta_modifier__description_du_champ" autocapitalize="off" >' + description_du_champ.replace( /"/g , '&quot;' ) + '</textarea>';
        t+='</details>';
        /*
          =====================================================================================================
        */
        t+='<details><summary style="font-weight: bold;' + (fonction_pour_liste1 !== '' ? ( 'color:red;' ) : ( '' )) + '">fonction js pour liste</summary>';
        t+='<textarea rows="4" cols="50" id="meta_modifier__fonction_pour_liste1" autocapitalize="off" >';
        if(fonction_pour_liste1 !== ''){
            /* hugues */
            let fonction_pour_liste1_en_rev=fonction_pour_liste1.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ).replace( /¶LF¶/g , '\n' ).replace( /¶CR¶/g , '\r' ).replace( /¶CRLF¶/g , '\r\n' );
            let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( fonction_pour_liste1_en_rev , {} );
            if(obj1.__xst === __xsu){
                t+=obj1.__xva;
            }else{
                return({"__xst" : __xer ,"__xme" : 'le rev décrit dans fonction_pour_liste1 n\'a pas pu être transformé en js ' + this.__ig1.nl2()});
            }
        }
        t+='</textarea>';
        t+='</details>';
        /*
          =====================================================================================================
        */
        t+='<br />';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_un_champ_de_modale(';
        cmd+=' id_svg_rectangle_du_champ(' + id_svg_rectangle_du_champ + '),';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >modifier</button>';
        /*
          =====================================================================================================
        */
        t+='<hr />';
        t+='<h3>operations</h3>';
        if(this.__ig1.chi_id_projet === 1){
            t+='<b>projet cible : </b>';
            t+='<select id="vv_chi_id_projet">';
            for( let i=0 ; i < this.__liste_des_projets.length ; i++ ){
                if(this.__liste_des_projets[i] !== 2){
                    t+='<option value="' + this.__liste_des_projets[i] + '" ' + (vv_chi_id_projet === this.__liste_des_projets[i] ? ( ' selected' ) : ( '' )) + '>' + this.__liste_des_projets[i] + '</option>';
                }
            }
            t+='</select>';
        }else{
            t+='<input id="vv_chi_id_projet" type="hidden" value="1" />';
        }
        let le_sql1='select distinct ' + nom_du_champ + ' , count(*) from ' + nom_de_la_table + ' GROUP BY ' + nom_du_champ + ' ORDER BY ' + nom_du_champ + ' ASC LIMIT 500;';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(requete_sur_base0(';
        cmd+='le_sql1(\'' + le_sql1 + '\'),';
        cmd+='id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '),';
        cmd+='utilite(dictinct_count),';
        cmd+='nom_de_la_table(' + nom_de_la_table + ')';
        cmd+='nom_du_champ(' + nom_du_champ + ')';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
        cmd+=' vv_chi_id_projet(' + vv_chi_id_projet + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >' + le_sql1 + '</button>';
        /*  */
        let le_sql2='select distinct ' + nom_du_champ + ' , count(*) from ' + nom_de_la_table + ' GROUP BY ' + nom_du_champ + ' ORDER BY ' + nom_du_champ + ' DESC LIMIT 500;';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(requete_sur_base0(';
        cmd+='le_sql1(\'' + le_sql2 + '\'),';
        cmd+='id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '),';
        cmd+='utilite(dictinct_count),';
        cmd+='nom_de_la_table(' + nom_de_la_table + ')';
        cmd+='nom_du_champ(' + nom_du_champ + ')';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
        cmd+=' vv_chi_id_projet(' + vv_chi_id_projet + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >' + le_sql2 + '</button>';
        let le_sql3='SELECT MAX(length(' + nom_du_champ + ')) FROM ' + nom_de_la_table + '';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(page_exécuter_une_requete_sql_directement_sur_la_base(';
        cmd+='id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + ')';
        cmd+='requete(\'' + le_sql3.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
        cmd+='nom_du_champ(' + nom_du_champ + ')';
        cmd+='nom_de_la_table(' + nom_de_la_table + ')';
        cmd+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >' + le_sql3 + '</button>';
        /*
          =====================================================================================================
        */
        t+='<hr />';
        t+='<h3>supprimer le champ</h3>';
        t+='<p class="yy__0">Veuillez vérifier que vous avez bien supprimé le champ de la base</p>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(supprimer_le_champ_de_modale(';
        cmd+=' id_svg_text(' + id_element_texte_du_nom_de_champ_svg + '),';
        cmd+=' id_svg_conteneur_table(\'' + id_svg_conteneur_table + '\')';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' id_svg_rectangle_du_champ(' + id_svg_rectangle_du_champ + '),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" >supprimer le champ du svg</button>';
        t+='<hr />';
        /*
          =====================================================================================================
          =====================================================================================================
        */
        t+='<h2>dans la base de donnée</h2>';
        /*
          =====================================================================================================
        */
        t+='<hr />';
        t+='<h3>ajouter</h3>';
        var cmd='';
        cmd+='m1(n1(\'' + this.moi + '\'),f1(ajouter_en_bdd_le_champ_de_modale(';
        cmd+=' id_element_texte_du_nom_de_champ_svg(' + id_element_texte_du_nom_de_champ_svg + '),';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' id_svg_rectangle_du_champ(' + id_svg_rectangle_du_champ + ')';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >ajouter le champ en bdd</button>';
        t+='<span class="yy__0">Ne pas oublier de réécrire la base après un ajout d\'un champ en base de donnée</span>';
        t+='<hr />';
        /*
          =====================================================================================================
        */
        t+='<h3>supprimer</h3>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(supprimer_en_bdd_le_champ_de_modale(';
        cmd+=' id_element_texte_du_nom_de_champ_svg(' + id_element_texte_du_nom_de_champ_svg + '),';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' id_svg_rectangle_du_champ(' + id_svg_rectangle_du_champ + ')';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + ')';
        cmd+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" >supprimer le champ en bdd</button>';
        t+='<hr />';
        /*
          =====================================================================================================
        */
        this.__ig1.affiche_sous_fenetre1( t );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
      function afficher_resultat_comparaison_base_physique_et_base_virtuelle
    */
    /* afficher_resultat_comparaison_base_physique_et_base_virtuelle( par ){ */
    recuperer_les_tableaux_des_bases( mat , d , le_message_serveur ){
        /* par */
        this.__ig1.fermer_la_sous_fenetre();
        var differences_entre_les_tables=false;
        var differences_entre_les_champs=false;
        var differences_entre_les_indexe=false;
        /* console.log( par ); */
        let par=le_message_serveur.__xva;
        var tables={};
        for(var a1 in par['tableau1']){
            tables[a1]={"presente_dans_tableau_1" : true ,"presente_dans_tableau_2" : false};
        }
        for(var a2 in par['tableau2']){
            if(tables.hasOwnProperty( a2 )){
                tables[a2].presente_dans_tableau_2=true;
            }else{
                tables[a2]={"presente_dans_tableau_1" : false ,"presente_dans_tableau_2" : true};
                this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : ' la table ' + a2 + ' est absente de la base physique[tableau1] '} );
                differences_entre_les_tables=true;
            }
        }
        for(var a0 in tables){
            if(tables[a0].presente_dans_tableau_2 === false){
                this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : ' la table ' + a0 + ' est absente du schema svg[tableau2]'} );
                differences_entre_les_tables=true;
            }
        }
        if(differences_entre_les_tables === true){
            this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : ' des tables ne sont pas les mêmes'} );
        }else{
            this.__ig1.ajoute_message( {"__xst" : __xsu ,"__xme" : ' il y a les mêmes tables dans les deux tableaux'} );
        }
        if(differences_entre_les_tables === false){
            for(var a0 in tables){
                /*
                  les champs sont-t-ils vraiment les mêmes
                */
                for(var i in par['tableau2'][a0].liste_des_champs){
                    if(!par['tableau1'][a0].liste_des_champs.hasOwnProperty( i )){
                        differences_entre_les_champs=true;
                        par['tableau2'][a0].liste_des_champs[i].absent_de_l_autre_tableau=true;
                    }
                }
                for(var i in par['tableau1'][a0].liste_des_champs){
                    if(!par['tableau2'][a0].liste_des_champs.hasOwnProperty( i )){
                        differences_entre_les_champs=true;
                        par['tableau1'][a0].liste_des_champs[i].absent_de_l_autre_tableau=true;
                    }
                }
                for(var i in par['tableau2'][a0].liste_des_indexes){
                    if(!par['tableau1'][a0].liste_des_indexes.hasOwnProperty( i )){
                        differences_entre_les_indexe=true;
                        par['tableau2'][a0].liste_des_indexes[i].absent_de_l_autre_tableau=true;
                    }
                }
                for(var i in par['tableau1'][a0].liste_des_indexes){
                    if(!par['tableau2'][a0].liste_des_indexes.hasOwnProperty( i )){
                        differences_entre_les_indexe=true;
                        par['tableau1'][a0].liste_des_indexes[i].absent_de_l_autre_tableau=true;
                    }
                }
            }
        }
        /*
          analyse des indexes
        */
        var tables_indexes={};
        for(var a0 in tables){
            tables_indexes[a0]={"indexes" : null};
            if(tables[a0].presente_dans_tableau_1 === true && tables[a0].presente_dans_tableau_2 === true){
                var indexes={};
                for(var ind_index in par['tableau1'][a0]['liste_des_indexes']){
                    indexes[ind_index]={
                        "table" : a0 ,
                        "present_dans_tableau_1" : true ,
                        "tableau1" : par['tableau1'][a0]['liste_des_indexes'][ind_index] ,
                        "present_dans_tableau_2" : false ,
                        "tableau2" : null
                    };
                    var champs_de_l_index='';
                    for(var champ_de_l_index in par['tableau1'][a0]['liste_des_indexes'][ind_index]['champs']){
                        champs_de_l_index+=',' + champ_de_l_index;
                    }
                    if(champs_de_l_index !== ''){
                        champs_de_l_index=champs_de_l_index.substr( 1 );
                    }
                    indexes[ind_index]['tableau1'].champs_de_l_index=champs_de_l_index;
                }
                for(var ind_index in par['tableau2'][a0]['liste_des_indexes']){
                    if(indexes.hasOwnProperty( ind_index )){
                        indexes[ind_index].present_dans_tableau_2=true;
                        indexes[ind_index].tableau2=par['tableau2'][a0]['liste_des_indexes'][ind_index];
                        var champs_de_l_index='';
                        for(var champ_de_l_index in par['tableau2'][a0]['liste_des_indexes'][ind_index]['champs']){
                            champs_de_l_index+=',' + champ_de_l_index;
                        }
                        if(champs_de_l_index !== ''){
                            champs_de_l_index=champs_de_l_index.substr( 1 );
                        }
                        indexes[ind_index]['tableau2'].champs_de_l_index=champs_de_l_index;
                        if(indexes[ind_index].tableau2['name'] !== indexes[ind_index].tableau1['name']
                               || indexes[ind_index].tableau2['unique'] !== indexes[ind_index].tableau1['unique']
                               || indexes[ind_index].tableau2['champs_de_l_index'] !== indexes[ind_index].tableau1['champs_de_l_index']
                        ){
                            par['tableau2'][a0]['liste_des_indexes'][ind_index]['different']=true;
                            differences_entre_les_indexe=true;
                        }
                    }else{
                        indexes[ind_index]={
                            "table" : a0 ,
                            "present_dans_tableau_1" : false ,
                            "tableau1" : null ,
                            "present_dans_tableau_2" : true ,
                            "tableau2" : par['tableau2'][a0]['liste_des_indexes'][ind_index]
                        };
                        var champs_de_l_index='';
                        for(var champ_de_l_index in par['tableau2'][a0]['liste_des_indexes'][ind_index]['champs']){
                            champs_de_l_index+=',' + champ_de_l_index;
                        }
                        if(champs_de_l_index !== ''){
                            champs_de_l_index=champs_de_l_index.substr( 1 );
                        }
                        indexes[ind_index]['tableau2'].champs_de_l_index=champs_de_l_index;
                        par['tableau2'][a0]['liste_des_indexes'][ind_index]['different']=true;
                        differences_entre_les_indexe=true;
                    }
                }
                tables_indexes[a0].indexes=JSON.parse( JSON.stringify( indexes ) );
            }
        }
        /*
          analyse des champs des tables
        */
        var tables_champs={};
        for(var a0 in tables){
            tables_champs[a0]={"champs" : null};
            if(tables[a0].presente_dans_tableau_1 === true && tables[a0].presente_dans_tableau_2 === true){
                var champs={};
                for(var ind_champ in par['tableau1'][a0]['liste_des_champs']){
                    champs[ind_champ]={
                        "table" : a0 ,
                        "presente_dans_tableau_1" : true ,
                        "champs1" : par['tableau1'][a0]['liste_des_champs'][ind_champ] ,
                        "presente_dans_tableau_2" : false ,
                        "champs2" : null
                    };
                }
                for(var ind_champ in par['tableau2'][a0]['liste_des_champs']){
                    if(champs.hasOwnProperty( ind_champ )){
                        champs[ind_champ].presente_dans_tableau_2=true;
                        champs[ind_champ].champs2=par['tableau2'][a0]['liste_des_champs'][ind_champ];
                        if(champs[ind_champ].champs2['type'].toLowerCase() !== champs[ind_champ].champs1['type'].toLowerCase()
                               || champs[ind_champ].champs2['dflt_value'] !== champs[ind_champ].champs1['dflt_value']
                               || champs[ind_champ].champs2['auto_increment'] !== champs[ind_champ].champs1['auto_increment']
                               || champs[ind_champ].champs2['notnull'] !== champs[ind_champ].champs1['notnull']
                               || champs[ind_champ].champs2['pk'] !== champs[ind_champ].champs1['pk']
                               || champs[ind_champ].champs2['cle_etrangere'].hasOwnProperty( 'cid' ) !== champs[ind_champ].champs1['cle_etrangere'].hasOwnProperty( 'cid' )
                               || champs[ind_champ].champs2['cle_etrangere'].hasOwnProperty( 'cid' ) === champs[ind_champ].champs1['cle_etrangere'].hasOwnProperty( 'cid' )
                                   && champs[ind_champ].champs2['cle_etrangere'].hasOwnProperty( 'cid' ) === true
                                   && !(champs[ind_champ].champs2['cle_etrangere']['table'] === champs[ind_champ].champs1['cle_etrangere']['table']
                                           && champs[ind_champ].champs2['cle_etrangere']['from'] === champs[ind_champ].champs1['cle_etrangere']['from']
                                           && champs[ind_champ].champs2['cle_etrangere']['to'] === champs[ind_champ].champs1['cle_etrangere']['to'])
                        ){
                            par['tableau2'][a0]['liste_des_champs'][ind_champ]['different']=true;
                            differences_entre_les_champs=true;
                        }
                    }else{
                        champs[ind_champ]={"table" : a0 ,"presente_dans_tableau_1" : false ,"presente_dans_tableau_2" : true};
                        par['tableau2'][a0]['liste_des_champs'][ind_champ]['different']=true;
                        differences_entre_les_champs=true;
                    }
                }
                if(differences_entre_les_champs === true){
                    for(var champ in champs){
                        if(champs[champ].presente_dans_tableau_1 === true && champs[champ].presente_dans_tableau_2 === true){
                            for(var typechamp in champs[champ]['champs1']){
                                if( typeof champs[champ].champs1[typechamp] === 'object'){
                                }else{
                                    if(champs[champ].champs1[typechamp] === champs[champ].champs2[typechamp]){
                                    }else{
                                        if('cid' === typechamp){
                                        }else if(typechamp === 'auto_increment'){
                                            this.__ig1.ajoute_message( {
                                                    "__xst" : __xer ,
                                                    "__xme" : ' pour la table ' + a0 + ' , le champ ' + champ + ' , le type ' + typechamp + ' on a une différence mais ce n\'est peut-être pas une erreur ! '
                                                } );
                                        }else{
                                            this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : ' pour la table ' + a0 + ' , le champ ' + champ + ' , le type ' + typechamp + ' on a une différence'} );
                                        }
                                    }
                                }
                            }
                        }else{
                            if(champs[champ].presente_dans_tableau_1 === true && champs[champ].presente_dans_tableau_2 === false){
                                this.__ig1.ajoute_message( {
                                        "__xst" : __xer ,
                                        "__xme" : ' pour la table ' + a0 + ' , le champ ' + champ + ' est dans la base physique mais pas dans la base du champ généré '
                                    } );
                            }else{
                                this.__ig1.ajoute_message( {
                                        "__xst" : __xer ,
                                        "__xme" : ' pour la table ' + a0 + ' , le champ ' + champ + ' est dans la base du champ généré mais pas dans la base physique  '
                                    } );
                            }
                        }
                    }
                }
                tables_champs[a0].champs=JSON.parse( JSON.stringify( champs ) );
            }
        }
        var t='<table>';
        t+='<tr><th>Tables</th><th>dans la base physique</th><th>dans champ genere</th><th>action ou id</th></tr>';
        for(var nom_de_la_table in tables){
            t+='<tr>';
            t+='<td>' + nom_de_la_table + '</td>';
            t+='<td>' + (tables[nom_de_la_table].presente_dans_tableau_1 ? ( '<span class="yy__1">oui</span>' ) : ( 'non' )) + '</td>';
            t+='<td>' + (tables[nom_de_la_table].presente_dans_tableau_2 ? ( '<span class="yy__1">oui</span>' ) : ( 'non' )) + '</td>';
            t+='</tr>';
        }
        t+='</table>';
        t+='<table>';
        t+='<tr>';
        t+='<td colspan="4">';
        t+=differences_entre_les_tables ?
          ( 
            '<div class="yy__0">Il y a une différence entre les tables</div>'
          ) : ( 
            '<div class="yy__1">Pas de différence entre les tables</div>'
          );
        t+=differences_entre_les_champs ?
          ( 
            '<div class="yy__0">Il y a une différence entre les champs</div>'
          ) : ( 
            '<div class="yy__1">Pas de différence entre les champs</div>'
          );
        t+=differences_entre_les_indexe ?
          ( 
            '<div class="yy__0">Il y a une différence entre les indexes</div>'
          ) : ( 
            '<div class="yy__1">Pas de différence entre les indexes</div>'
          );
        t+='<div id="vv_meme_ordre"></div>';
        t+='<button rev_clic1="m1(n1(\'' + this.moi + '\'),f1(modale_modifier_la_base(id_bdd_de_la_base(' + par.id_bdd_de_la_base_en_cours + '))))" class="yy_b1 yy__3">base(' + par.id_bdd_de_la_base_en_cours + ')</button>';
        if(differences_entre_les_tables === false
               && differences_entre_les_champs === false
               && differences_entre_les_indexe === false
        ){
            t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(reecrire_la_base_a_partir_du_shema()))">réécrire</button>';
        }
        t+='</td>';
        t+='</tr>';
        t+='<tr>';
        t+='<tr>';
        t+='<th style="border:1px red solid;">Base physique</th>';
        t+='<th style="border:1px red solid;">Base du SVG</th>';
        t+='</tr>';
        t+='<tr>';
        let tableau_ordre={};
        var references=['tableau1','tableau2'];
        /* 1 : base physique , 2 : svg */
        let physique_ou_svg='';
        let numero=0;
        let difference_d_ordre=false;
        let cle_differente='';
        for(var ref in references){
            numero=0;
            physique_ou_svg='phy : ';
            if(ref === '1'){
                physique_ou_svg='svg : ';
            }
            t+='<td style="vertical-align: baseline;">';
            t+='<table>';
            for(var nom_de_la_table in par[references[ref]]){
                numero++;
                if(references[ref] === 'tableau1'){
                    tableau_ordre[nom_de_la_table]=numero;
                }else{
                    if(!(tableau_ordre.hasOwnProperty( nom_de_la_table ) && tableau_ordre[nom_de_la_table] === numero)){
                        if(difference_d_ordre === false){
                            cle_differente=nom_de_la_table;
                        }
                        difference_d_ordre=true;
                    }
                }
                t+='<tr>';
                t+='<th style="color:red;">' + physique_ou_svg + '' + nom_de_la_table + '</th>';
                t+='<th style="text-align:left;">type</th>';
                t+='<th style="text-align:left;">pk</th>';
                t+='<th style="text-align:left;">nn</th>';
                t+='<th style="text-align:left;" title="clé étrangère">ce</th>';
                t+='<th style="text-align:left;max-width:15em;">dft</th>';
                t+='</tr>';
                for(var nom_du_champ in par[references[ref]][nom_de_la_table].liste_des_champs){
                    t+='<tr>';
                    var la_class_quoi='';
                    if(par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ].hasOwnProperty( 'different' )
                           && par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ].different === true
                    ){
                        la_class_quoi='yy__2';
                    }
                    if(par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ].hasOwnProperty( 'absent_de_l_autre_tableau' )
                           && par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ].absent_de_l_autre_tableau === true
                    ){
                        la_class_quoi='yy__2';
                    }
                    var proprietes_a_tester=[
                        'name',
                        'type',
                        'pk',
                        'notnull',
                        'cle_etrangere',
                        'dflt_value'
                    ];
                    for(var ind_prop in proprietes_a_tester){
                        numero++;
                        if(references[ref] === 'tableau1'){
                            if(proprietes_a_tester[ind_prop] === 'name'){
                                let ccc=nom_de_la_table + '_' + par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]];
                                tableau_ordre[ccc]=numero;
                            }
                        }else{
                            if(proprietes_a_tester[ind_prop] === 'name'){
                                let ccc=nom_de_la_table + '_' + par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]];
                                if(!(tableau_ordre.hasOwnProperty( ccc ) && tableau_ordre[ccc] === numero)){
                                    if(difference_d_ordre === false){
                                        cle_differente=ccc;
                                    }
                                    difference_d_ordre=true;
                                }
                            }
                        }
                        let le_style=' ';
                        if(proprietes_a_tester[ind_prop] === 'dflt_value'){
                            le_style=' style="max-width:10em;min-width:10em;" ';
                        }
                        if(references[ref] === 'tableau1'){
                            /* base physique */
                            if(par['tableau2'].hasOwnProperty( nom_de_la_table ) && par['tableau2'][nom_de_la_table].liste_des_champs[nom_du_champ]){
                                if(par['tableau2'][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] !== par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]]
                                ){
                                    if(proprietes_a_tester[ind_prop] === 'cle_etrangere'){
                                        if(par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]].hasOwnProperty( 'cid' )
                                        ){
                                            let tt1=par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]];
                                            t+='<td ' + le_style + ' title="reference(' + tt1.table + ',' + tt1.to + ')">1</td>';
                                        }else{
                                            t+='<td ' + le_style + ' > </td>';
                                        }
                                    }else{
                                        t+='<td ' + le_style + ' class="yy__0">' + par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] + '</td>';
                                    }
                                }else{
                                    if(par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] === null
                                           && 'dflt_value' === proprietes_a_tester[ind_prop]
                                    ){
                                        t+='<td ' + le_style + '  class="' + la_class_quoi + '"></td>';
                                    }else{
                                        if(proprietes_a_tester[ind_prop] === 'cle_etrangere'){
                                            t+='<td ' + le_style + '  class="' + la_class_quoi + '">ce</td>';
                                        }else{
                                            t+='<td ' + le_style + '  class="' + la_class_quoi + '">' + par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] + '</td>';
                                        }
                                    }
                                }
                            }else{
                                t+='<td ' + le_style + '  class="yy__0">' + par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] + '</td>';
                            }
                        }else{
                            /* svg */
                            if(proprietes_a_tester[ind_prop] === 'dflt_value'
                                   && par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] === null
                            ){
                                t+='<td ' + le_style + '  class="' + la_class_quoi + '"></td>';
                            }else if(proprietes_a_tester[ind_prop] === 'cle_etrangere'){
                                if(par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]].hasOwnProperty( 'cid' )
                                ){
                                    let tt1=par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]];
                                    t+='<td ' + le_style + ' title="reference(' + tt1.table + ',' + tt1.to + ')">1</td>';
                                }else{
                                    t+='<td ' + le_style + ' > </td>';
                                }
                            }else{
                                t+='<td ' + le_style + '  class="' + la_class_quoi + '">' + par[references[ref]][nom_de_la_table].liste_des_champs[nom_du_champ][proprietes_a_tester[ind_prop]] + '</td>';
                            }
                        }
                    }
                    t+='</tr>';
                }
                /*
                  affichage des indexes
                */
                try{
                    if(references[ref] === 'tableau1'){
                        /* base physique */
                        if(tables_indexes.hasOwnProperty( nom_de_la_table )){
                            for(var nom_de_l_index in tables_indexes[nom_de_la_table].indexes){
                                t+='<tr>';
                                if(tables_indexes[nom_de_la_table].indexes[nom_de_l_index].present_dans_tableau_1 === false){
                                    t+='<td><b class="yy__0">' + nom_de_l_index + ' absent</b></td>';
                                }else{
                                    t+='<td><b style="color:green;">' + nom_de_l_index + '</b></td>';
                                    if(tables_indexes[nom_de_la_table].indexes[nom_de_l_index].present_dans_tableau_2 === true
                                           && tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].unique === tables_indexes[nom_de_la_table].indexes[nom_de_l_index]['tableau2'].unique
                                    ){
                                        t+='<td>unique ' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].unique + '</td>';
                                    }else{
                                        t+='<td class="yy__0">unique ' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].unique + '</td>';
                                    }
                                    if(tables_indexes[nom_de_la_table].indexes[nom_de_l_index].present_dans_tableau_2 === true
                                           && tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].champs_de_l_index === tables_indexes[nom_de_la_table].indexes[nom_de_l_index]['tableau2'].champs_de_l_index
                                    ){
                                        t+='<td colspan="5" style="word-break: break-word;">' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]]['champs_de_l_index'] + '</td>';
                                    }else{
                                        debugger;
                                        t+='<td colspan="5" class="yy__0"  style="word-break: break-word;">' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]]['champs_de_l_index'] + '</td>';
                                    }
                                }
                                t+='</tr>';
                            }
                        }
                    }else if(references[ref] === 'tableau2'){
                        /* svg */
                        if(tables_indexes.hasOwnProperty( nom_de_la_table )){
                            for(var nom_de_l_index in tables_indexes[nom_de_la_table].indexes){
                                t+='<tr>';
                                t+='<td>';
                                if(tables_indexes[nom_de_la_table].indexes[nom_de_l_index].present_dans_tableau_2 === false){
                                    t+='<b class="yy__0">' + nom_de_l_index + ' absent</b>';
                                }else{
                                    t+='<b>' + nom_de_l_index + '</b>';
                                    if(tables_indexes[nom_de_la_table].indexes[nom_de_l_index].present_dans_tableau_1 === true
                                           && tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].unique === tables_indexes[nom_de_la_table].indexes[nom_de_l_index]['tableau1'].unique
                                    ){
                                        t+='<td>unique ' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].unique + '</td>';
                                    }else{
                                        t+='<td class="yy__0">unique ' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].unique + '</td>';
                                    }
                                    if(tables_indexes[nom_de_la_table].indexes[nom_de_l_index].present_dans_tableau_1 === true
                                           && tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]].champs_de_l_index === tables_indexes[nom_de_la_table].indexes[nom_de_l_index]['tableau1'].champs_de_l_index
                                    ){
                                        t+='<td colspan="5" style="word-break: break-word;">' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]]['champs_de_l_index'] + '</td>';
                                    }else{
                                        t+='<td colspan="5" class="yy__0" style="word-break: break-word;">' + tables_indexes[nom_de_la_table].indexes[nom_de_l_index][references[ref]]['champs_de_l_index'] + '</td>';
                                    }
                                }
                                t+='</td>';
                                t+='</tr>';
                            }
                        }
                    }
                }catch(err){
                    console.error( 'err=' , err );
                    debugger;
                }
            }
            t+='</table>';
            t+='</td>';
        }
        t+='</tr></table>';
        this.__ig1.affiche_sous_fenetre1( t );
        if(differences_entre_les_tables === false
               && differences_entre_les_champs === false
               && differences_entre_les_indexe === false
        ){
            if(difference_d_ordre === true){
                document.getElementById( 'vv_meme_ordre' ).innerHTML='<div class="yy__2">l\'ordre est différent ' + cle_differente + '</div>';
            }else{
                document.getElementById( 'vv_meme_ordre' ).innerHTML='<div class="yy__1">l\'ordre est le même</div>';
            }
        }
        /*  */
        vv_sous_fenetre1.showModal();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    comparer_la_base_physique_et_la_base_virtuelle( mat , d ){
        let er=__xer;
        let id_bdd_de_la_base_en_cours=0;
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var obj1=this.#creer_rev_de_la_base_a_partir_de_svg( id_bdd_de_la_base_en_cours );
        if(obj1.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var obj2=this.__ig1.__rev1.rev_tm( obj1.__xva );
        if(obj2.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var obj3=this.__m_rev_vers_sql1.c_tab_vers_sql( obj2.__xva , {} );
        if(obj3.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        let obj={
            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(recuperer_les_tableaux_des_bases(id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ')))))' ,
            "__xva" : {"source_base_sql" : obj3.__xva ,"id_bdd_de_la_base_en_cours" : id_bdd_de_la_base_en_cours}
        };
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    creer_la_base_sur_disque_a_partir_du_shema( mat , d , le_colis1=null ){
        let id_bdd_de_la_base_en_cours=0;
        for( let i=0 ; i < mat.length ; i++ ){
            if((mat[i][1] === 'id_bdd_de_la_base_en_cours'
                       || 'temp' === mat[i][1])
                   && mat[i][2] === 'f'
                   && mat[i][8] === 1
                   && mat[i + 1][2] === 'c'
            ){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#id_bdd_de_la_base_en_cours=parseInt( id_bdd_de_la_base_en_cours , 10 );
        this.__ig1.supprimer_les_messages();
        let obj=this.#creer_rev_de_la_base_a_partir_de_svg( this.#id_bdd_de_la_base_en_cours );
        if(obj.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : 'Problème sur ' + this.__ig1.nl2()});
        }
        var texte_rev=obj.__xva;
        var obj2=this.__ig1.__rev1.rev_tm( texte_rev );
        if(obj2.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : 'Problème sur ' + this.__ig1.nl2()});
        }
        var obj3=this.__m_rev_vers_sql1.c_tab_vers_sql( obj2.__xva , {} );
        if(obj3.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : 'Problème sur ' + this.__ig1.nl2()});
        }
        obj={
            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(creer_la_base_sur_disque_a_partir_du_shema(id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + ')))))' ,
            "__xva" : {
                 /*  */
                "source_sql_de_la_base" : obj3.__xva ,
                "id_bdd_de_la_base" : id_bdd_de_la_base_en_cours
            }
        };
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    reecrire_la_base_a_partir_du_shema( mat ){
        let id_bdd=0;
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_bdd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(this.#id_bdd_de_la_base_en_cours > 0){
            id_bdd=this.#id_bdd_de_la_base_en_cours;
        }else{
            return({"__xst" : __xer ,"__xme" : "Page de base sélectionnée"});
        }
        var liste_des_tables=[];
        var liste_des_tables_champs={};
        this.__ig1.supprimer_les_messages();
        var obj=this.#creer_rev_de_la_base_a_partir_de_svg( this.#id_bdd_de_la_base_en_cours );
        if(obj.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var texte_rev=obj.__xva;
        var obj2=this.__ig1.__rev1.rev_tm( texte_rev );
        if(obj2.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var obj3=this.__m_rev_vers_sql1.c_tab_vers_sql( obj2.__xva , {} );
        if(obj3.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var source_sql_de_la_base=obj3.__xva;
        var tab=obj2.__xva;
        var l01=tab.length;
        for( var i=1 ; i < l01 ; i=tab[i][12] ){
            if(tab[i][1] === 'créer_table' && tab[i][2] === 'f'){
                let nom_de_la_table='';
                for( var j=i + 1 ; j < l01 ; j=tab[j][12] ){
                    if(tab[j][1] === "nom_de_la_table" && tab[j][2] === 'f'){
                        if(tab[j][8] === 1 && tab[j + 1][2] === 'c'){
                            nom_de_la_table=tab[j + 1][1];
                            liste_des_tables.push( nom_de_la_table );
                            liste_des_tables_champs[nom_de_la_table]=[];
                        }else{
                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                        }
                    }
                }
                for( var j=i + 1 ; j < l01 ; j=tab[j][12] ){
                    if(tab[j][1] === "champs" && tab[j][2] === 'f'){
                        for( var k=j + 1 ; k < l01 ; k=tab[k][12] ){
                            if(tab[k][1] === "champ" && tab[k][2] === 'f'){
                                for( var l=k + 1 ; l < l01 ; l=tab[l][12] ){
                                    if(tab[l][1] === "nom_du_champ" && tab[l][2] === 'f' && tab[l][8] === 1 && tab[l + 1][2] === 'c'){
                                        liste_des_tables_champs[nom_de_la_table].push( '`' + tab[l + 1][1] + '`' );
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        let obj1={
             /*  */
            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(reconstruire_la_base_a_partir_du_shema_sur_disque())))' ,
            "__xva" : {
                 /*  */
                "id_bdd_de_la_base" : this.#id_bdd_de_la_base_en_cours ,
                "source_sql_de_la_base" : source_sql_de_la_base ,
                "liste_des_tables" : liste_des_tables ,
                "liste_des_tables_champs" : liste_des_tables_champs
            }
        };
        this.__ig1.envoyer_un_colis_au_worker( obj1 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    remplir_les_metas_de_la_table( mat , d ){
        let id_de_la_zone=0;
        let masculin_feminin='d\'une ';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_de_la_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_de_la_zone=mat[i + 1][1];
            }else if(mat[i][1] === 'masculin_feminin' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                if(parseInt( mat[i + 1][1] , 10 ) === 1){
                    masculin_feminin='d\'un ';
                }
            }
        }
        if(id_de_la_zone !== ''){
            let nom_de_la_table=document.getElementById( id_de_la_zone ).value;
            try{
                if(nom_de_la_table.substr( 3 , 1 ) === '_'){
                    document.getElementById( 'vv_distinction_pour_liste' ).value='liste des ' + nom_de_la_table.substr( 4 );
                }else{
                    document.getElementById( 'vv_distinction_pour_liste' ).value='liste des ' + nom_de_la_table;
                }
            } catch {}
            try{
                if(nom_de_la_table.substr( 3 , 1 ) === '_'){
                    document.getElementById( 'vv_distinction_pour_isad' ).value=masculin_feminin + nom_de_la_table.substr( 4 , nom_de_la_table.length - 5 );
                }else{
                    document.getElementById( 'vv_distinction_pour_isad' ).value=masculin_feminin + nom_de_la_table.substr( 0 , nom_de_la_table.length - 1 );
                }
            } catch {}
            try{
                if(nom_de_la_table.substr( 3 , 1 ) === '_'){
                    document.getElementById( 'vv_permet_la_gestion_de' ).value=nom_de_la_table.substr( 4 , nom_de_la_table.length - 5 );
                }else{
                    document.getElementById( 'vv_permet_la_gestion_de' ).value=nom_de_la_table.substr( 0 , nom_de_la_table.length - 1 );
                }
            } catch {}
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modale_modifier_la_base( mat , d ){
        let id_bdd_de_la_base=0;
        let lmat=mat.length;
        for( let i=d + 1 ; i < lmat ; i=mat[i][12] ){
            if('id_bdd_de_la_base' === mat[i][1] && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#id_bdd_de_la_base_en_cours=id_bdd_de_la_base;
        var t='';
        t+='<h1>modification de la base</h1>';
        /*
        */
        t+='<hr /><h3>données générales</h3>';
        let obj_meta={"collate" : '' ,"default_charset" : ''};
        var id_svg_rectangle_de_la_base=0;
        var lst=document.getElementById( "refZnDessin" ).getElementsByTagName( 'rect' );
        for( var i=0 ; i < lst.length ; i++ ){
            if('rectangle_de_base' === lst[i].getAttribute( 'type_element' )
                   && parseInt( lst[i].getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 ) === id_bdd_de_la_base
            ){
                id_svg_rectangle_de_la_base=lst[i].getAttribute( 'id' );
                if(lst[i].getAttribute( 'donnees_rev_meta_de_la_base' ) && lst[i].getAttribute( 'donnees_rev_meta_de_la_base' ) !== ''){
                    obj_meta=this.#corrige_meta_base( lst[i].getAttribute( 'donnees_rev_meta_de_la_base' ) , {} );
                }
            }
        }
        t+='<label class="yy_lib1">';
        t+='default_charset : ' + '<input type="text" id="vv_meta_default_charset" class="yy_input1" value="' + obj_meta.default_charset.replace( /"/g , '&quot;' ) + '" autocapitalize="off"  size="7" max-length="32" style="width:6em;" />';
        t+=' <details><summary style="color:red;">?</summary>utf8mb4</details>';
        t+='</label>';
        t+='<label class="yy_lib1">';
        t+='collate : ' + '<input type="text" id="vv_meta_collate" class="yy_input1" value="' + obj_meta.collate.replace( /"/g , '&quot;' ) + '" autocapitalize="off" size="7" max-length="32" style="width:6em;" />';
        t+=' <details><summary style="color:red;">?</summary>utf8mb4_unicode_ci</details>';
        t+='</label>';
        t+='<label class="yy_lib1">';
        t+='<button class="yy_b1 yy__3" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(modifier_la_base_de_modale(id_svg_rectangle_de_la_base(' + id_svg_rectangle_de_la_base + '))))';
        t+='">modifier</button>';
        t+='</label>';
        /*
        */
        t+='<hr /><h3>ajouter une table</h3>';
        t+='nom de la table <input id="vv_nom_de_la_nouvelle_table" type="text" value="tbl_zzzs" autocapitalize="off" />';
        t+='<button class="yy_b1 yy__3" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(remplir_les_metas_de_la_table(id_de_la_zone(\'vv_nom_de_la_nouvelle_table\'),masculin_feminin(1))))';
        t+='">remplir les champs masculin</button>';
        t+='<button class="yy_b1 yy__4" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(remplir_les_metas_de_la_table(id_de_la_zone(\'vv_nom_de_la_nouvelle_table\'),masculin_feminin(0))))';
        t+='">remplir les champs féminin</button>';
        t+='<br />';
        for(let i in this.#liste_des_meta_table){
            let enreg=this.#liste_des_meta_table[i];
            if(enreg.zone_html2 === 'text'){
                t+='<label class="yy_lib1">';
                t+=enreg.nom_du_meta_table.replace( /_/g , ' ' );
                t+=' : <input id="vv_' + enreg.nom_du_meta_table + '" class="yy_input1" type="text" autocapitalize="off" value="';
                if(enreg.nom_du_meta_table === 'rang_de_la_table'){
                    t+='0';
                }
                t+='" size="' + enreg.lng + '" />';
                if(enreg.hasOwnProperty( 'exemple' )){
                    t+='<details><summary style="color:red;">?</summary>';
                    t+=enreg.exemple;
                    t+='</details>';
                }
                t+='</label>';
            }else if(enreg.zone_html2 === 'textarea'){
                t+='<label class="yy_lib1">';
                t+='<details>';
                t+='  <summary>' + enreg.nom_du_meta_table.replace( /_/g , ' ' ) + '</summary>';
                t+=' <textarea id="vv_' + enreg.nom_du_meta_table + '" rows="5" cols="50" autocapitalize="off" /></textarea>';
                if(enreg.hasOwnProperty( 'exemple' )){
                    t+=enreg.exemple;
                }
                t+='</details>';
                t+='</label>';
            }else{
                t+='<label class="yy_lib1">';
                t+=enreg.nom_du_meta_table.replace( /_/ , ' ' );
                t+=' : <input type="range" id="vv_' + enreg.nom_du_meta_table + '" class="yy_ouinon" min="0" max="1" step="1" value="0">';
                if(enreg.hasOwnProperty( 'exemple' )){
                    t+='<details><summary style="color:red;">?</summary>';
                    t+=enreg.exemple;
                    t+='</details>';
                }
                t+='</label>';
            }
        }
        t+='<button class="yy_b1 yy__3" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(ajouter_une_table_provenant_de_modale(id_de_la_zone(\'vv_nom_de_la_nouvelle_table\'))))';
        t+='">ajouter la table</button>';
        t+='<hr />';
        /*
          =====================================================================================================
        */
        t+='<h3>comparer la base physique et la base virtuelle</h3>';
        var rev='';
        rev+='m1(';
        rev+=' n1(\'' + this.moi + '\'),';
        rev+=' f1(';
        rev+='  comparer_la_base_physique_et_la_base_virtuelle(';
        rev+='   id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + ')';
        rev+='  )';
        rev+=' )';
        rev+=')';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + rev + '">comparer la base physique et la base virtuelle</button>';
        /*
          =====================================================================================================
        */
        t+='<hr /><h3>réécrire la base physique à partir de ce schéma</h3>';
        t+='<p>il faut que la comparaison soit sans erreur et il faut sauvegarder la base virtuelle</p>';
        rev='';
        rev+='m1(n1(' + this.moi + '),f1(reecrire_la_base_a_partir_du_shema()))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + rev + '">réécrire</button>';
        /*
          =====================================================================================================
        */
        t+='<hr /><h3>créer la base physique à partir de ce schéma</h3>';
        rev='';
        rev+='m1(n1(' + this.moi + '),f1(creer_la_base_sur_disque_a_partir_du_shema(id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '))))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + rev + '">créer</button>';
        /*
          =====================================================================================================
        */
        t+='<hr /><h3>voir la définition de la base à partir_de ce schema</h3>';
        rev='';
        rev+='m1(n1(' + this.moi + '),f1(voir_la_définition_de_la_base_à_partir_de_ce_schema(id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '))))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + rev + '">voir</button>';
        /*
          =====================================================================================================
        */
        t+='<hr /><h3>exécuter une requete sql directement sur la base</h3>';
        rev='';
        rev+='m1(n1(' + this.moi + '),f1(page_exécuter_une_requete_sql_directement_sur_la_base(id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '))))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + rev + '">page exécuter</button>';
        /*
          =====================================================================================================
        */
        let tab_des_tables=[];
        if(id_svg_rectangle_de_la_base > 0){
            t+='<hr /><h3>ordonner les tables</h3>';
            let la_base=document.getElementById( 'refZnDessin' ).querySelectorAll( '[type_element="conteneur_de_base"]' );
            let les_tables=la_base[0].querySelectorAll( '[type_element="rectangle_de_table"]' );
            for( let i=0 ; i < les_tables.length ; i++ ){
                let le_rev=les_tables[i].getAttribute( 'meta_rev_de_la_table' );
                let nom_de_la_table='';
                let rang_de_la_table=0;
                let obj1=this.__ig1.__rev1.t2m( le_rev );
                let mat1=obj1.__xva;
                for( let j=1 ; j < mat1.length ; j=mat1[j][12] ){
                    if(mat1[j][1] === 'meta' && mat1[j][2] === 'f'){
                        for( let k=j + 1 ; k < mat1.length ; k=mat1[k][12] ){
                            if(mat1[k][1] === 'nom_de_la_table' && mat1[k][8] === 1 && mat1[k][2] === 'f' && mat1[k + 1][2] === 'c'){
                                nom_de_la_table=mat1[k + 1][1];
                            }else if(mat1[k][1] === 'rang_de_la_table' && mat1[k][8] === 1 && mat1[k][2] === 'f' && mat1[k + 1][2] === 'c'){
                                rang_de_la_table=parseInt( mat1[k + 1][1] , 10 );
                            }
                        }
                    }
                }
                if(nom_de_la_table !== ''){
                    tab_des_tables.push( [rang_de_la_table,nom_de_la_table,le_rev,les_tables[i].id] );
                }
            }
            if(tab_des_tables.length > 0){
                tab_des_tables.sort( function( a , b ){
                        return(a[0] - b[0]);
                } );
                t+='<table>';
                t+='<tr>';
                t+='<td>';
                t+='<ul id="ordre_modifie" >';
                for( i=0 ; i < tab_des_tables.length ; i++ ){
                    t+='<li';
                    t+=' data-nom_de_la_table="' + tab_des_tables[i][1] + '"';
                    t+=' data-le_rev="' + tab_des_tables[i][2].replace( /"/g , '&quot;' ) + '"';
                    t+=' data-id_svg="' + tab_des_tables[i][3] + '"';
                    t+='>' + tab_des_tables[i][1] + '</li>';
                }
                t+='</ul>';
                t+='</td>';
                t+='<td>';
                rev='m1(n1(' + this.moi + '),f1(trier_les_tables(id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '),nom_de_zone(ordre_modifie))))';
                t+='<button class="yy_b1" rev_clic1="' + rev + '">enregistrer cet ordre</button>';
                t+='</td>';
                t+='<tr>';
                t+='<table>';
            }
        }
        /*
          =====================================================================================================
        */
        this.__ig1.affiche_sous_fenetre1( t );
        if(tab_des_tables.length > 0){
            let options1={
                "hauteur_max_en_vh" : 80 ,
                "largeur_max" : /* entre 20 et 80 */'400px' ,
                "afficher_le_bouton_supprimer" : /* 'calc(100% - 50px)', */false ,
                "fonction_appelee_apres_action" : this.action_sur_tri ,
                "arborescent" : false ,
                "class_du_bouton_deplacer" : 'yy_b1'
            };
            import( '/f0?n0=_tri_arbre1_c.js&__version=' + this.__ig1.__version ).then( ( m ) => {
                    /* debugger */
                    let aa=new m['_tri_arbre1']( this );
                    aa.construire_arbre( 'ordre_modifie' , options1 );
            } );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    trier_les_tables( mat , d ){
        let id_bdd_de_la_base_en_cours=0;
        let nom_de_zone='';
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_zone=mat[i + 1][1];
            }
        }
        if(id_bdd_de_la_base_en_cours > 0 && nom_de_zone !== ''){
            let tab_des_tables=[];
            let aa=document.getElementById( nom_de_zone ).querySelectorAll( '[data-nom_de_la_table]' );
            for( let i=0 ; i < aa.length ; i++ ){
                tab_des_tables.push( [aa[i].getAttribute( 'data-nom_de_la_table' ),aa[i].getAttribute( 'data-le_rev' ),aa[i].getAttribute( 'data-id_svg' )] );
            }
            for( let i=0 ; i < tab_des_tables.length ; i++ ){
                let obj_meta_de_la_table=this.#corrige_meta_table( tab_des_tables[i][1] , {"rang_de_la_table" : i} , tab_des_tables[i][0] );
                document.getElementById( tab_des_tables[i][2] ).setAttribute( 'meta_rev_de_la_table' , obj_meta_de_la_table.texte.replace( /"/g , '&quot;' ) );
            }
        }
        this.__ig1.fermer_la_sous_fenetre();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    exécution_d_une_requete_sql_directement_sur_la_base( mat , d ){
        document.getElementById( 'vv_resultat_sql_direct1' ).innerHTML='';
        let id_bdd_de_la_base_en_cours=0;
        let nom_de_zone='';
        let vv_chi_id_projet=1;
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_zone=mat[i + 1][1];
            }else if(mat[i][1] === 'vv_chi_id_projet' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                vv_chi_id_projet=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(!(nom_de_zone !== '' && id_bdd_de_la_base_en_cours > 0 && document.getElementById( nom_de_zone ))){
            return({"__xst" : __xer ,"__xme" : 'la zone doit contenir une commande sql'});
        }
        let source_sql=document.getElementById( nom_de_zone ).value;
        let cmd='';
        cmd+='pm1(m1(n1(' + this.moi + '),f1(executer_sql3(';
        cmd+=' contexte(executer_un_ordre_sql_directe)';
        cmd+=' id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + ')';
        cmd+=' vv_chi_id_projet(' + vv_chi_id_projet + ')';
        cmd+='))))';
        let obj={"__xac" : cmd ,"__xva" : {"source_sql" : source_sql}};
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    page_exécuter_une_requete_sql_directement_sur_la_base( mat , d ){
        this.__ig1.fermer_la_sous_fenetre();
        let id_bdd_de_la_base_en_cours=0;
        let nom_de_la_table='';
        let nom_du_champ='';
        let id_svg_conteneur_table=0;
        let id_svg_champ_en_cours=0;
        let requete='';
        let vv_chi_id_projet=1;
        for( let i=0 ; i < mat.length ; i++ ){
            if((mat[i][1] === 'id_bdd_de_la_base_en_cours'
                       || 'temp' === mat[i][1])
                   && mat[i][2] === 'f'
                   && mat[i][8] === 1
                   && mat[i + 1][2] === 'c'
            ){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'requete' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                requete=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_champ_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_champ_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'vv_chi_id_projet' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                vv_chi_id_projet=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let t='';
        t+='<h1>exécuter une requête sql</h1>';
        if(this.__ig1.chi_id_projet === 1 && vv_chi_id_projet > 1){
            t+='<h4>projet cible : ' + vv_chi_id_projet + '</h4>';
        }
        /*  */
        t+='<div class="yy_conteneur_txtara">';
        t+='    <div>\r\n';
        t+=this.__ig1.__fnt1.boutons_edition1( 'vv_commande_sql' );
        t+='    </div>\r\n';
        t+='<textarea data-editeur1="source_editeur1"  id="vv_commande_sql" rows="15" cols="50" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">';
        if(requete !== ''){
            t+=requete.replace( /<br \/>/g , '\r\n' ).replace( /\\\\/g , '\\' ).replace( /\\\'/g , '\'' );
        }else{
            t+='insert INTO tbl_acces( chi_id_acces , chp_nom_acces , chx_groupe_acces , chx_metier_acces , cht_parametres_acces , che_actif_acces )\n';
            t+='VALUES( 0 , \'anonymes\' , 1 , 2 , \'{}\' , 1 );\n\n';
            t+='DELETE FROM tbl_acces WHERE chi_id_acces = 0;\n\n';
            t+='mettre les valeurs d\'un champ date heure dans un champ date\n';
            t+='UPDATE tbl_caisses set dt = substr(dt_hr,0,11);\n\n';
            t+='mettre les valeurs d\'un champ date heure dans un heure date\n';
            t+='UPDATE tbl_caisses set hr = substr(dt_hr,12,8);\n\n';
        }
        t+='</textarea>';
        t+='</div>\r\n';
        let rev='';
        rev+='m1(n1(' + this.moi + '),f1(exécution_d_une_requete_sql_directement_sur_la_base(';
        rev+='id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + '),';
        rev+='nom_de_zone(vv_commande_sql)';
        rev+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
        rev+=')))';
        t+='<button class="yy_b1 yy__2" rev_clic1="' + rev + '">exécuter</button>';
        if(id_bdd_de_la_base_en_cours > 0
               && nom_de_la_table !== ''
               && nom_du_champ !== ''
               && id_svg_champ_en_cours > 0
               && id_svg_conteneur_table > 0
        ){
            t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(modale_modifier_le_champ(';
            t+='id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ')';
            t+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
            t+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
            t+='nom_du_champ(' + nom_du_champ + ')';
            t+='nom_de_la_table(' + nom_de_la_table + ')';
            t+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
            t+=')))">retour au champ 2 b(' + id_bdd_de_la_base_en_cours + ') ' + nom_de_la_table + '.' + nom_du_champ + '</button>';
            let le_sql1='select distinct ' + nom_du_champ + ' , count(*) from ' + nom_de_la_table + ' GROUP BY ' + nom_du_champ + ' ORDER BY ' + nom_du_champ + ' ASC LIMIT 500;';
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(requete_sur_base0(';
            cmd+='le_sql1(\'' + le_sql1 + '\'),';
            cmd+='id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + '),';
            cmd+='utilite(dictinct_count),';
            cmd+='nom_de_la_table(' + nom_de_la_table + ')';
            cmd+='nom_du_champ(' + nom_du_champ + ')';
            cmd+='id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
            cmd+='id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
            cmd+='vv_chi_id_projet(' + vv_chi_id_projet + ')';
            cmd+=')))';
            t+='<br /><button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >' + le_sql1 + '</button>';
        }
        t+='<div id="vv_resultat_sql_direct1"></div>';
        if(nom_de_la_table !== '' && nom_du_champ !== ''){
            let tt='SELECT MAX(length(' + nom_du_champ + ')) FROM ' + nom_de_la_table + '';
            t+='<button class="yy_b1" rev_clic1="m1(n1(__ig1),f1(maj_contenu(type_cible(valeur_constante),id(vv_commande_sql),valeur(valeur_constante(\'' + tt + '\')))))">' + tt + '</button>';
        }
        t+='<textarea rows="3" cols="50">';
        t+=`SELECT MAX(length(fld_nomcomfr_modele)) FROM tbl_modeles
         WHERE fld_toweb_modele = 1
         
         UPDATE tbl_xxx SET chd_heure_xxx = substr( fld_date_ts_xxx , 12 , 8 )
         
         UPDATE tbl_xxx SET chd_date_xxx = substr( fld_date_ts_xxx , 0 , 11)
        `;
        t+='</textarea>';
        t+='<a href="https://sqlite.org/lang_corefunc.html" target="_blank">sqlite</a>';
        this.__ig1.affiche_sous_fenetre1( t );
        document.getElementById( 'vv_sous_fenetre1' ).style.minWidth='80%';
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    voir_la_définition_de_la_base_à_partir_de_ce_schema( mat , d ){
        this.__ig1.fermer_la_sous_fenetre();
        let id_bdd_de_la_base_en_cours=0;
        for( let i=0 ; i < mat.length ; i++ ){
            if((mat[i][1] === 'id_bdd_de_la_base_en_cours'
                       || 'temp' === mat[i][1])
                   && mat[i][2] === 'f'
                   && mat[i][8] === 1
                   && mat[i + 1][2] === 'c'
            ){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#id_bdd_de_la_base_en_cours=parseInt( id_bdd_de_la_base_en_cours , 10 );
        this.__ig1.supprimer_les_messages();
        let obj=this.#creer_rev_de_la_base_a_partir_de_svg( this.#id_bdd_de_la_base_en_cours );
        if(obj.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : 'erreur de reconstruction du rev à partir du schema [' + this.__ig1.nl2() + ']'});
        }
        /*
        */
        var texte_rev=obj.__xva;
        var obj2=this.__ig1.__rev1.rev_tm( texte_rev );
        if(obj2.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : 'erreur de construction de la matrice du rev [' + this.__ig1.nl2() + ']'});
        }
        /*
        */
        var obj3=this.__m_rev_vers_sql1.c_tab_vers_sql( obj2.__xva , {} );
        if(obj3.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : 'erreur de construction de la matrice du rev [' + this.__ig1.nl2() + ']'});
        }
        var source_sql_de_la_base=obj3.__xva;
        let t='';
        t+='<h1>définition de la base</h1>';
        /*  */
        t+='<div class="yy_conteneur_txtara">';
        t+='    <div>\r\n';
        t+=this.__ig1.__fnt1.boutons_rev3( 'cht_rev_source' );
        t+='    </div>\r\n';
        t+='<textarea data-editeur1="rev"  id="cht_rev_source" rows="10" cols="50" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' + this.__ig1.fi2( texte_rev ) + '</textarea>';
        t+='</div>\r\n';
        /*  */
        t+='<div class="yy_conteneur_txtara">';
        t+='    <div>\r\n';
        t+=this.__ig1.__fnt1.boutons_edition1( 'cht_genere_source' );
        t+='    </div>\r\n';
        t+='<textarea data-editeur1="source_editeur1"  id="cht_genere_source" rows="10" cols="50" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' + this.__ig1.fi2( source_sql_de_la_base ) + '</textarea>';
        t+='</div>\r\n';
        /*  */
        this.__ig1.affiche_sous_fenetre1( t );
        document.getElementById( 'vv_sous_fenetre1' ).style.width='80%';
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #modifier_une_table_en_bdd( nom_de_la_table , txt_ordre_original , txt_ordre_modifie , liste_ordre_modifie , mode_supression_de_champ , en_base_et_sur_schema ){
        /*
          cette fonction est utilisée à la fois
          - pour réordonner les champs
          - pour supprimer un champ 
          Dans ce dernier cas, si en_base_et_sur_schema = __xsu , on supprime aussi sur schema
        */
        var lst=document.getElementsByTagName( 'g' );
        var racine_du_svg=null;
        var id_svg_conteneur_table=0;
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'id_bdd_de_la_base_en_cours' )
                   && parseInt( lst[i].getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 ) === parseInt( this.#id_bdd_de_la_base_en_cours , 10 )
            ){
                racine_du_svg=lst[i];
                break;
            }
        }
        if(racine_du_svg === null){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        var t0='';
        var tab_des_champs=[];
        var tab_des_index_rev=[];
        var tab_des_index_sql=[];
        lst=racine_du_svg.getElementsByTagName( 'rect' );
        var nom_table_temporaire='___temporaire___';
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) == 'rectangle_de_table'){
                var nom_de_la_table_extraction=lst[i].getAttribute( 'nom_de_la_table' );
                if(nom_de_la_table_extraction === nom_de_la_table){
                    t0=this.#creer_definition_table_en_rev( lst[i] , nom_table_temporaire );
                }
            }else if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) == 'rectangle_d_index'){
                if(lst[i].getAttribute( 'nom_de_la_table_pour_l_index' )
                       && lst[i].getAttribute( 'nom_de_la_table_pour_l_index' ) === nom_de_la_table
                ){
                    tab_des_index_rev.push( 'ajouter_index(' + lst[i].getAttribute( 'donnees_rev_de_l_index' ) + ')' );
                }
            }
        }
        var nouveauTableau=[];
        for( let i=0 ; i < liste_ordre_modifie.length ; i++ ){
            for( let j=0 ; j < tab_des_champs.length ; j++ ){
                if(tab_des_champs[j][0] === liste_ordre_modifie[i]){
                    nouveauTableau.push( tab_des_champs[j][1] );
                }
            }
        }
        var nouveau_rev=(t0 + nouveauTableau.join( ',' )) + '))';
        var chaine_create_table='';
        var obj1=this.__ig1.__rev1.rev_tm( nouveau_rev );
        if(obj1.__xst === __xsu){
            var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                chaine_create_table=obj2.__xva;
            }else{
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
        }else{
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        for( let i=0 ; i < tab_des_index_rev.length ; i++ ){
            var obj1=this.__ig1.__rev1.rev_tm( tab_des_index_rev[i] );
            if(obj1.__xst === __xsu){
                var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
                if(obj2.__xst === __xsu){
                    tab_des_index_sql.push( obj2.__xva );
                }else{
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
            }else{
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #reordonner_les_champs_de_la_table_dans_le_svg( id_bdd_de_la_base , nom_de_la_table , ordre_modifie , id_svg_conteneur_table , nouveau_rev ){
        /*
          supprimer récursivement tous les éléments de la table
        */
        this.#supprimer_recursivement_les_elements_de_l_arbre( id_bdd_de_la_base , id_svg_conteneur_table );
        var obj1=this.__ig1.__rev1.rev_tm( nouveau_rev );
        if(obj1.__xst === __xsu){
            var indice_courant=this.#recuperer_prochain_id_svg();
            this.#ajouter_table_et_index_a_arbre( obj1.__xva , 1 , indice_courant , id_bdd_de_la_base , nom_de_la_table );
            this.#modifier_les_references_des_liens( id_bdd_de_la_base );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    bouton_ordonner_les_champs_sur_svg_uniquement( mat , d ){
        let nom_de_la_table='';
        let id_svg_rectangle_de_la_table=0;
        let id_svg_conteneur_table=0;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var ids_ordre_modifie=[];
        var lst1=document.querySelectorAll( '[data-id_original_pour_tri="ordre_modifie"]' );
        for( var i=0 ; i < lst1.length ; i++ ){
            var sub_lst=lst1[i]['querySelectorAll']( '[data-attributs_originaux]' );
            for( var j=0 ; j < sub_lst.length ; j++ ){
                let attributs_originaux=JSON.parse( sub_lst[j].getAttribute( 'data-attributs_originaux' ) );
                ids_ordre_modifie.push( parseInt( attributs_originaux['data-id_rectangle_champ'] , 10 ) );
            }
        }
        var chaine_des_index='';
        var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'rect' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) === 'rectangle_d_index'){
                let obji=this.#creer_definition_index_en_rev( lst[i] );
                if(obji.__xst !== __xsu){
                    return({"__xst" : __xsu ,"__xme" : obji.__xme});
                }
                chaine_des_index+=obji.__xva;
            }
        }
        let nouveau_rev=this.#creer_definition_table_en_rev( document.getElementById( id_svg_rectangle_de_la_table ) , null , ids_ordre_modifie );
        this.#supprimer_recursivement_les_elements_de_l_arbre( this.#id_bdd_de_la_base_en_cours , id_svg_conteneur_table , 'tri_des_champs' );
        nouveau_rev+=chaine_des_index;
        var obj1=this.__ig1.__rev1.rev_tm( nouveau_rev );
        if(obj1.__xst === __xsu){
            var indice_courant=this.#recuperer_prochain_id_svg();
            let id_tab_table_en_cours=0;
            for( let i=1 ; i < obj1.__xva.length ; i++ ){
                if(obj1.__xva[i][1] === 'créer_table' && obj1.__xva[i][2] === 'f'){
                    id_tab_table_en_cours=i;
                    break;
                }
            }
            this.#ajouter_table_et_index_a_arbre( obj1.__xva , id_tab_table_en_cours , indice_courant , this.#id_bdd_de_la_base_en_cours , nom_de_la_table );
            this.#modifier_les_references_des_liens( this.#id_bdd_de_la_base_en_cours );
        }
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    bouton_ordonner_les_champs_en_base_et_sur_le_svg( mat , d ){
        let nom_de_la_table='';
        let id_svg_rectangle_de_la_table=0;
        let id_svg_conteneur_table=0;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var liste_ordre_modifie=[];
        var txt_ordre_original='';
        var txt_ordre_modifie='';
        var ids_ordre_original=[];
        var ids_ordre_modifie=[];
        var lst1=document.querySelectorAll( '[data-id_original_pour_tri="ordre_original"]' );
        for( var i=0 ; i < lst1.length ; i++ ){
            var sub_lst=lst1[i]['querySelectorAll']( '[data-attributs_originaux]' );
            for( var j=0 ; j < sub_lst.length ; j++ ){
                let attributs_originaux=JSON.parse( sub_lst[j].getAttribute( 'data-attributs_originaux' ) );
                let contenu_original=sub_lst[j].getAttribute( 'data-contenu_original' );
                txt_ordre_original+=',' + contenu_original;
                ids_ordre_original.push( parseInt( attributs_originaux['data-id_rectangle_champ'] , 10 ) );
            }
        }
        var lst1=document.querySelectorAll( '[data-id_original_pour_tri="ordre_modifie"]' );
        for( var i=0 ; i < lst1.length ; i++ ){
            var sub_lst=lst1[i]['querySelectorAll']( '[data-attributs_originaux]' );
            for( var j=0 ; j < sub_lst.length ; j++ ){
                let attributs_originaux=JSON.parse( sub_lst[j].getAttribute( 'data-attributs_originaux' ) );
                let contenu_original=sub_lst[j].getAttribute( 'data-contenu_original' );
                liste_ordre_modifie.push( contenu_original );
                txt_ordre_modifie+=',' + contenu_original;
                ids_ordre_modifie.push( parseInt( attributs_originaux['data-id_rectangle_champ'] , 10 ) );
            }
        }
        if(txt_ordre_modifie === ''){
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        txt_ordre_modifie=txt_ordre_modifie.substr( 1 );
        txt_ordre_original=txt_ordre_original.substr( 1 );
        /*
          création de la table temporaire
        */
        let reference_base='`bdd_' + this.#id_bdd_de_la_base_en_cours + '`.';
        let nom_table_temporaire='____tempo____';
        let t0=this.#creer_definition_table_en_rev( document.getElementById( id_svg_rectangle_de_la_table ) , nom_table_temporaire , ids_ordre_modifie );
        let chaine_create_table='';
        var obj1=this.__ig1.__rev1.rev_tm( t0 );
        if(obj1.__xst === __xsu){
            var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                chaine_create_table=obj2.__xva + '\n';
            }else{
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
        }else{
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        /*
          copie des données de la table actuelle vers la table temporaire
        */
        let ttt='';
        ttt+='insérer(';
        ttt+='   nom_de_la_table(' + nom_table_temporaire + '),';
        ttt+='   valeurs(';
        for( let i=0 ; i < liste_ordre_modifie.length ; i++ ){
            ttt+='     champ( `' + liste_ordre_modifie[i] + '` )';
        }
        ttt+='   ),';
        ttt+='   sql(';
        ttt+='      sélectionner(';
        ttt+='         valeurs( ';
        for( let i=0 ; i < liste_ordre_modifie.length ; i++ ){
            ttt+='     champ( `' + liste_ordre_modifie[i] + '` )';
        }
        ttt+='         ),';
        ttt+='         provenance(';
        ttt+='            table_reference(';
        ttt+='              source( nom_de_la_table(`' + nom_de_la_table + '`))';
        ttt+='            )';
        ttt+='         )';
        ttt+='      )';
        ttt+='   )';
        ttt+=')';
        let chaine_copier_donnees='';
        var obj1=this.__ig1.__rev1.rev_tm( ttt );
        if(obj1.__xst === __xsu){
            var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                chaine_copier_donnees=obj2.__xva + '\n\n';
            }else{
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
        }else{
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        let chaine_drop='\n\nDROP TABLE `' + nom_de_la_table + '`;\n';
        let chaine_renommer='\n\nALTER TABLE  ' + nom_table_temporaire + ' RENAME TO `' + nom_de_la_table + '`;\n';
        var chaine_des_index='';
        var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'rect' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) === 'rectangle_d_index'){
                let obji=this.#creer_definition_index_en_rev( lst[i] );
                if(obji.__xst !== __xsu){
                    return({"__xst" : __xer ,"__xme" : obji.__xme});
                }
                chaine_des_index+=obji.__xva;
            }
        }
        let chaine_creer_index='';
        if(chaine_des_index !== ''){
            var obj1=this.__ig1.__rev1.rev_tm( chaine_des_index );
            if(obj1.__xst === __xsu){
                var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
                if(obj2.__xst === __xsu){
                    chaine_creer_index=obj2.__xva + '\n';
                }else{
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
            }else{
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
        }
        let les_sql='';
        les_sql+='BEGIN TRANSACTION;\n';
        les_sql+=chaine_create_table;
        les_sql+=chaine_copier_donnees;
        les_sql+=chaine_drop;
        les_sql+=chaine_renommer;
        les_sql+=chaine_creer_index;
        les_sql+='COMMIT;';
        let cmd='';
        cmd+='pm1(m1(n1(' + this.moi + '),f1(executer_sql3(';
        cmd+=' contexte(ordonner_les_champs)';
        cmd+=' id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' ids_ordre_modifie(' + ids_ordre_modifie.join( ',' ) + ')';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ')';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        cmd+=' chaine_des_index(' + chaine_des_index + ')';
        cmd+='))))';
        let obj={
             /*  */
            "__xac" : cmd ,
            "__xva" : {
                 /*  */
                "source_sql" : les_sql ,
                "operation_table" : 'reordonner_les_champs' ,
                 /* "maj" : maj */
                }
        };
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
      retour serveur
    */
    executer_sql3( mat , d , le_colis1 ){
        let contexte='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'contexte' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                contexte=mat[i + 1][1];
            }
        }
        switch (contexte){
            case 'ordonner_les_champs' :
                this.apres_trier_les_champs1( mat , d );
                this.__ig1.fermer_la_sous_fenetre();
                break;
                
            case 'apres_renommer_une_table1' :
                this.apres_renommer_une_table1( mat , d );
                this.__ig1.fermer_la_sous_fenetre();
                break;
                
            case 'renommer_en_bdd_un_champ' :
                this.apres_renommer_un_champs1( mat , d );
                this.__ig1.fermer_la_sous_fenetre();
                break;
                
            case 'ajouter_en_bdd_le_champ' : break;
            case 'supprimer_en_bdd_le_champ' :
                /* this.apres_supprimer_un_champs1(mat,d); */
                this.__ig1.fermer_la_sous_fenetre();
                break;
                
            case 'executer_un_ordre_sql_directe' :
                /* this.apres_supprimer_un_champs1(mat,d); */
                if(le_colis1.__xva.hasOwnProperty( 'lignes' ) && le_colis1.__xva.lignes.length > 0){
                    let t='';
                    t+='<table>';
                    t+='<tr>';
                    t+='<th>N°</th>';
                    t+='<th>champ</th>';
                    t+='<th>valeur</th>';
                    t+='</tr>';
                    for( let i=0 ; i < le_colis1.__xva.lignes.length ; i++ ){
                        for(let j in le_colis1.__xva.lignes[i]){
                            t+='<tr>';
                            t+='<td>' + i + '</td>';
                            t+='<td>' + j + '</td>';
                            t+='<td>';
                            if(le_colis1.__xva.lignes[i][j] === null){
                                t+='<b>null</b>';
                            }else{
                                t+=this.__ig1.fi2( le_colis1.__xva.lignes[i][j] );
                            }
                            t+='<td>';
                            t+='</tr>';
                        }
                    }
                    t+='<table>';
                    document.getElementById( 'vv_resultat_sql_direct1' ).innerHTML=t;
                }
                break;
                
            default: debugger;
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    apres_trier_les_champs1( mat , d ){
        let id_bdd_de_la_base=0;
        let id_svg_conteneur_table=0;
        let ids_ordre_modifie=[];
        let id_svg_rectangle_de_la_table=0;
        let nom_de_la_table='';
        let chaine_des_index='';
        let l01=mat.length;
        for( let j=d + 1 ; j < l01 ; j=mat[j][12] ){
            if(mat[j][1] === 'id_bdd_de_la_base' && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                id_bdd_de_la_base=parseInt( mat[j + 1][1] , 10 );
            }else if(mat[j][1] === 'id_svg_conteneur_table' && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[j + 1][1] , 10 );
            }else if(mat[j][1] === 'id_svg_rectangle_de_la_table' && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[j + 1][1] , 10 );
            }else if(mat[j][1] === 'nom_de_la_table' && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                nom_de_la_table=mat[j + 1][1];
            }else if(mat[j][1] === 'chaine_des_index' && mat[j][2] === 'f'){
                if(mat[j][8] === 0){
                    /* il n'y a pas d'index */
                }else{
                    let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( mat , j , true , j + 1 );
                    if(obj3.__xst === __xsu){
                        chaine_des_index=obj3.__xva;
                    }
                }
            }else if(mat[j][1] === 'ids_ordre_modifie' && mat[j][2] === 'f'){
                for( let k=j + 1 ; k < mat.length ; k=mat[k][12] ){
                    if(mat[k][2] === 'c'){
                        ids_ordre_modifie.push( mat[k][1] );
                    }
                }
            }
        }
        let nouveau_rev=this.#creer_definition_table_en_rev( document.getElementById( id_svg_rectangle_de_la_table ) , null , ids_ordre_modifie );
        this.#supprimer_recursivement_les_elements_de_l_arbre( id_bdd_de_la_base , id_svg_conteneur_table , 'tri_des_champs' );
        nouveau_rev+=chaine_des_index;
        var obj1=this.__ig1.__rev1.rev_tm( nouveau_rev );
        if(obj1.__xst === __xsu){
            var indice_courant=this.#recuperer_prochain_id_svg();
            let id_tab_table_en_cours=0;
            for( let i=1 ; i < obj1.__xva.length ; i++ ){
                if(obj1.__xva[i][1] === 'créer_table' && obj1.__xva[i][2] === 'f'){
                    id_tab_table_en_cours=i;
                    break;
                }
            }
            this.#ajouter_table_et_index_a_arbre( obj1.__xva , id_tab_table_en_cours , indice_courant , id_bdd_de_la_base , nom_de_la_table );
            this.#modifier_les_references_des_liens( id_bdd_de_la_base );
        }
        this.#dessiner_le_svg();
    }
    /*
      =============================================================================================================
    */
    ajouter_l_index_dans_modale( mat , d ){
        let nom_de_la_table='';
        let id_svg_conteneur_table=0;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var i=0;
        var j=0;
        var liste_des_champs_de_l_index=document.getElementById( 'liste_des_champs_de_l_index' ).value;
        if(liste_des_champs_de_l_index.trim() === ''){
            return({"__xst" : __xer ,"__xme" : 'la liste des champs doit être renseignée ' + this.__ig1.nl2()});
        }
        var nom_de_l_index=document.getElementById( 'nom_de_l_index' ).value;
        if(nom_de_l_index.trim() === ''){
            return({"__xst" : __xer ,"__xme" : 'le nom de l\'index doit être renseigné ' + this.__ig1.nl2()});
        }
        let trouve=false;
        var lst=document.getElementById( id_svg_conteneur_table ).getElementsByTagName( 'rect' );
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && 'rectangle_d_index' === lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'nom_de_l_index' ) === nom_de_l_index){
                    trouve=true;
                    break;
                }
            }
        }
        if(trouve === false){
            var message_de_l_index=document.getElementById( 'message_de_l_index' ).value;
            var unique=document.getElementById( 'unique' ).checked ? ( 1 ) : ( 0 );
            var max_id=-1;
            var lst=this.#svg_dessin.getElementsByTagName( '*' );
            for( i=0 ; i < lst.length ; i++ ){
                if(lst[i].id && this.__ig1.est_num( lst[i].id )){
                    j=parseInt( lst[i].id , 10 );
                    if(j > max_id){
                        max_id=j;
                    }
                }
            }
            max_id++;
            let donnees_rev_de_l_index='meta(#(),genre_meta(index_de_table),message(\'' + message_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'))';
            var a=this.#ajouter_index_a_table( this.#id_bdd_de_la_base_en_cours , max_id , nom_de_l_index , id_svg_conteneur_table , nom_de_la_table , donnees_rev_de_l_index , liste_des_champs_de_l_index , unique );
            this.__ig1.fermer_la_sous_fenetre();
            this.#dessiner_le_svg();
        }
        return({"__xst" : __xsu});
    }
    /*
      
      =============================================================================================================
    */
    raz_liste_des_champs_de_l_index(){
        document.getElementById( 'liste_des_champs_de_l_index' ).value='';
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajouter_un_champ_a_l_index_dans_modale( mat ){
        var nom_du_champ='';
        var null_est_unique=0;
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'null_est_unique' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                null_est_unique=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var contenu_actuel=document.getElementById( 'liste_des_champs_de_l_index' ).value;
        let a_ajouter='';
        if(null_est_unique === 0){
            a_ajouter='\'' + nom_du_champ.replace( /\\/ , '\\\\' ).replace( /\'/ , '\\\'' ) + '\'';
        }else{
            a_ajouter='null_est_unique(\'' + nom_du_champ.replace( /\\/ , '\\\\' ).replace( /\'/ , '\\\'' ) + '\')';
        }
        if(contenu_actuel === ''){
            document.getElementById( 'liste_des_champs_de_l_index' ).value='' + a_ajouter + '';
            document.getElementById( 'liste_des_champs_de_l_index' ).title='' + a_ajouter + '';
        }else{
            document.getElementById( 'liste_des_champs_de_l_index' ).value=document.getElementById( 'liste_des_champs_de_l_index' ).value + ',' + a_ajouter + '';
            document.getElementById( 'liste_des_champs_de_l_index' ).title=document.getElementById( 'liste_des_champs_de_l_index' ).value + ',' + a_ajouter + '';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    basculer_est_libelle_lien( mat , d ){
        let id_rectangle_de_champ=0;
        let id_svg_conteneur_table=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_rectangle_de_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_rectangle_de_champ=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let etat_futur_est_libelle_lien=document.getElementById( id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' ).indexOf( 'est_libelle_lien(1)' ) >= 0 ? ( 0 ) : ( 1 );
        let obj=this.#corrige_meta_champ( /*  */ document.getElementById( id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' ) , {"est_libelle_lien" : etat_futur_est_libelle_lien} , null );
        if(obj.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
        }
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_rectangle_de_champ].proprietes.donnees_rev_du_champ=obj.texte;
        let scrlTop=document.getElementById( 'vv_sous_fenetre1' ).scrollTop;
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        /* id_svg_conteneur_table */
        var obj1=this.__ig1.__rev1.rev_tm( 'id_svg_conteneur_table(' + id_svg_conteneur_table + '),scrollTop(' + scrlTop + ')' );
        if(obj1.__xst === __xsu){
            this.modale_gerer_la_table( obj1.__xva , 0 );
        }
    }
    /*
      =============================================================================================================
    */
    remplir_champ_avec_valeur( mat ){
        let id_du_champ='';
        let valeur='';
        for( let i=1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'valeur' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                valeur=mat[i + 1][1];
            }
        }
        try{
            document.getElementById( id_du_champ ).value=valeur;
        } catch {}
    }
    /*
      =============================================================================================================
    */
    maj_typologie( mat , d ){
        console.log( mat );
        let nom_zone='';
        let nom_zone_du_champ='';
        let nom_zone_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'nom_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_zone=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_zone_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_zone_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_zone_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_zone_de_la_table=mat[i + 1][1];
            }
        }
        if(!(nom_zone !== '' && nom_zone_du_champ !== '')){
            return({"__xst" : __xer ,"__xme" : 'nom_zone="' + nom_zone + '", nom_zone_du_champ="' + nom_zone_du_champ + '"'});
        }
        let nom_de_la_table=document.getElementById( nom_zone_de_la_table ).value;
        if(nom_de_la_table.substr( 0 , 4 ) === 'tbl_'){
            nom_de_la_table=nom_de_la_table.substr( 4 );
            if(nom_de_la_table.substr( nom_de_la_table.length - 1 , 1 ) === 's'){
                nom_de_la_table=nom_de_la_table.substr( 0 , nom_de_la_table.length - 1 );
            }else{
                nom_de_la_table='zzz';
            }
        }else{
            nom_de_la_table='zzz';
        }
        debugger;
        try{
            let nom_du_champ_actuel=document.getElementById( nom_zone_du_champ ).value;
            if(nom_du_champ_actuel === 'chi_'){
                let typologie=document.getElementById( nom_zone ).value;
                let a=document.getElementById( nom_zone_du_champ );
                switch (typologie){
                    case 'chi' :
                        a.value='chi_id_' + nom_de_la_table;
                        a.focus();
                        a.selectionStart=4;
                        a.selectionEnd=6;
                        break;
                        
                    case 'chp' :
                        a.value='chp_nom_' + nom_de_la_table;
                        a.focus();
                        a.selectionStart=4;
                        a.selectionEnd=7;
                        break;
                        
                    case 'chx' :
                        a.value='chx_parent_' + nom_de_la_table;
                        a.focus();
                        a.selectionStart=4;
                        a.selectionEnd=10;
                        break;
                        
                    default:
                        a.value=typologie + '_yyy_' + nom_de_la_table;
                        a.focus();
                        a.selectionStart=4;
                        a.selectionEnd=7;
                        break;
                        
                }
            }
        } catch {}
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    recupere_les_champs_virtuels( mat1 , nom_de_la_table , nom_table_reelle ){
        let liste_des_champs_de_la_table_virtuelle={};
        let ordre=0;
        let l02=mat1.length;
        for( let i=1 ; i < l02 ; i=mat1[i][12] ){
            if(mat1[i][1] === 'créer_table' && mat1[i][2] === 'f'){
                for( let j=i + 1 ; j < l02 ; j=mat1[j][12] ){
                    if(mat1[j][1] === 'nom_de_la_table' && mat1[j][2] === 'f' && mat1[j][8] === 1 && mat1[j + 1][2] === 'c'){
                        if(mat1[j + 1][1] === nom_de_la_table){
                            for( let k=i + 1 ; k < l02 ; k=mat1[k][12] ){
                                if(mat1[k][1] === 'champs' && mat1[k][2] === 'f'){
                                    for( let l=k + 1 ; l < l02 ; l=mat1[l][12] ){
                                        if(mat1[l][1] === 'champ' && mat1[l][2] === 'f'){
                                            for( let m=l + 1 ; m < l02 ; m=mat1[m][12] ){
                                                if(mat1[m][1] === 'nom_du_champ' && mat1[m][2] === 'f' && mat1[m][8] === 1 && mat1[m + 1][2] === 'c'){
                                                    liste_des_champs_de_la_table_virtuelle[mat1[m + 1][1]]={"dans_table_reelle" : false ,"est_primaire" : false ,"ordre" : ordre++};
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
        let liste_des_champs_de_la_table_reelle={};
        for( let i=1 ; i < l02 ; i=mat1[i][12] ){
            if(mat1[i][1] === 'créer_table' && mat1[i][2] === 'f'){
                for( let j=i + 1 ; j < l02 ; j=mat1[j][12] ){
                    if(mat1[j][1] === 'nom_de_la_table' && mat1[j][2] === 'f' && mat1[j][8] === 1 && mat1[j + 1][2] === 'c'){
                        if(mat1[j + 1][1] === nom_table_reelle){
                            for( let k=i + 1 ; k < l02 ; k=mat1[k][12] ){
                                if(mat1[k][1] === 'champs' && mat1[k][2] === 'f'){
                                    for( let l=k + 1 ; l < l02 ; l=mat1[l][12] ){
                                        if(mat1[l][1] === 'champ' && mat1[l][2] === 'f'){
                                            for( let m=l + 1 ; m < l02 ; m=mat1[m][12] ){
                                                if(mat1[m][1] === 'nom_du_champ' && mat1[m][2] === 'f' && mat1[m][8] === 1 && mat1[m + 1][2] === 'c'){
                                                    if(liste_des_champs_de_la_table_virtuelle.hasOwnProperty( mat1[m + 1][1] )){
                                                        liste_des_champs_de_la_table_virtuelle[mat1[m + 1][1]].dans_table_reelle=true;
                                                        for( let o=l + 1 ; o < l02 ; o=mat1[o][12] ){
                                                            if(mat1[o][1] === 'primary_key' && mat1[o][2] === 'f' && mat1[o][8] === 1 && mat1[o + 1][2] === 'c'){
                                                                liste_des_champs_de_la_table_virtuelle[mat1[m + 1][1]].est_primaire=true;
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
        return liste_des_champs_de_la_table_virtuelle;
    }
    /*
      =============================================================================================================
    */
    operation_trigger_update_de_la_table_virtuelle( mat , d ){
        var l01=mat.length;
        var id_svg_conteneur_table=0;
        var nom_de_la_table_virtuelle='';
        var id_bdd_de_la_base_en_cours=0;
        var operation='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table_virtuelle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table_virtuelle=mat[i + 1][1];
            }else if(mat[i][1] === 'operation' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                operation=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(id_bdd_de_la_base_en_cours > 0
               && nom_de_la_table_virtuelle !== ''
               && nom_de_la_table_virtuelle.substr( nom_de_la_table_virtuelle.length - 4 , 4 ) === '_fts'
        ){
            let obj=this.#creer_rev_de_la_base_a_partir_de_svg( id_bdd_de_la_base_en_cours );
            if(obj.__xst === __xsu){
                let objrev=this.__ig1.__rev1.rev_tm( obj.__xva );
                if(objrev.__xst === __xsu){
                    let mat1=objrev.__xva;
                    /*
                      afr _fts pour nom_de_la_table_virtuelle
                    */
                    let nom_table_reelle=nom_de_la_table_virtuelle.substr( 0 , nom_de_la_table_virtuelle.length - 4 );
                    let liste_des_champs_de_la_table_virtuelle=this.recupere_les_champs_virtuels( mat1 , nom_de_la_table_virtuelle , nom_table_reelle );
                    /* console.log('liste_des_champs_de_la_table_virtuelle=',liste_des_champs_de_la_table_virtuelle) */
                    let champ_primaire='';
                    for(let i in liste_des_champs_de_la_table_virtuelle){
                        if(liste_des_champs_de_la_table_virtuelle[i].dans_table_reelle === false){
                            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ "' + i + '" n\'est pas dans la table réelle'} ));
                        }
                        if(liste_des_champs_de_la_table_virtuelle[i].est_primaire === true){
                            champ_primaire=i;
                        }
                    }
                    if(champ_primaire === ''){
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ primaire n\'a pas été trouvé !'} ));
                    }
                    console.log( 'champ_primaire=' + champ_primaire );
                    let source_sql='';
                    if(operation === 'creer_trigger_update'){
                        source_sql+='CREATE TRIGGER update_' + nom_de_la_table_virtuelle + ' AFTER UPDATE ON ' + nom_table_reelle + ' BEGIN  \n';
                        source_sql+='UPDATE ' + nom_de_la_table_virtuelle + ' SET \n';
                        for(let i in liste_des_champs_de_la_table_virtuelle){
                            if(liste_des_champs_de_la_table_virtuelle[i].est_primaire === false){
                                source_sql+='  ' + i + ' = NEW.' + i + ' ,\r\n';
                            }
                        }
                        source_sql=source_sql.substr( source_sql , source_sql.length - 3 ) + '\r\n';
                        source_sql+='WHERE    ' + champ_primaire + ' = NEW.' + champ_primaire + ' ;\n';
                        source_sql+='END;\n';
                    }else if(operation === 'supprimer_trigger_update'){
                        source_sql+='DROP TRIGGER update_' + nom_de_la_table_virtuelle + ' ;\n';
                    }else{
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'l\'opération ' + operation + ' n\'est pas prise en compte'} ));
                    }
                    console.log( 'source_sql=' + source_sql );
                    let obj={
                        "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + ')))))' ,
                        "__xva" : {"source_sql" : source_sql ,"operation_table" : operation}
                    };
                    this.__ig1.envoyer_un_colis_au_worker( obj );
                    return({"__xst" : __xsu});
                }
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    operation_trigger_insert_de_la_table_virtuelle( mat , d ){
        var l01=mat.length;
        var id_svg_conteneur_table=0;
        var nom_de_la_table_virtuelle='';
        var id_bdd_de_la_base_en_cours=0;
        var operation='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table_virtuelle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table_virtuelle=mat[i + 1][1];
            }else if(mat[i][1] === 'operation' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                operation=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(id_bdd_de_la_base_en_cours > 0
               && nom_de_la_table_virtuelle !== ''
               && nom_de_la_table_virtuelle.substr( nom_de_la_table_virtuelle.length - 4 , 4 ) === '_fts'
        ){
            let obj=this.#creer_rev_de_la_base_a_partir_de_svg( id_bdd_de_la_base_en_cours );
            if(obj.__xst === __xsu){
                let objrev=this.__ig1.__rev1.rev_tm( obj.__xva );
                if(objrev.__xst === __xsu){
                    let mat1=objrev.__xva;
                    /*
                      afr _fts pour nom_de_la_table_virtuelle
                    */
                    let nom_table_reelle=nom_de_la_table_virtuelle.substr( 0 , nom_de_la_table_virtuelle.length - 4 );
                    let liste_des_champs_de_la_table_virtuelle=this.recupere_les_champs_virtuels( mat1 , nom_de_la_table_virtuelle , nom_table_reelle );
                    let champ_primaire='';
                    for(let i in liste_des_champs_de_la_table_virtuelle){
                        if(liste_des_champs_de_la_table_virtuelle[i].dans_table_reelle === false){
                            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ "' + i + '" n\'est pas dans la table réelle'} ));
                        }
                        if(liste_des_champs_de_la_table_virtuelle[i].est_primaire === true){
                            champ_primaire=i;
                        }
                    }
                    if(champ_primaire === ''){
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ primaire n\'a pas été trouvé !'} ));
                    }
                    console.log( 'champ_primaire=' + champ_primaire );
                    let source_sql='';
                    if(operation === 'creer_trigger_insert'){
                        source_sql+='CREATE TRIGGER insert_' + nom_de_la_table_virtuelle + ' AFTER INSERT ON ' + nom_table_reelle + ' BEGIN  \n';
                        source_sql+='INSERT INTO ' + nom_de_la_table_virtuelle + ' ( \n';
                        for(let i in liste_des_champs_de_la_table_virtuelle){
                            source_sql+='  ' + i + ' ,\r\n';
                        }
                        source_sql=source_sql.substr( source_sql , source_sql.length - 3 ) + '\r\n';
                        source_sql+=') VALUES (\n';
                        for(let i in liste_des_champs_de_la_table_virtuelle){
                            source_sql+='  NEW.' + i + ' ,\r\n';
                        }
                        source_sql=source_sql.substr( source_sql , source_sql.length - 3 ) + '\r\n';
                        source_sql+=');\n';
                        source_sql+='END;\n';
                    }else if(operation === 'supprimer_trigger_insert'){
                        source_sql+='DROP TRIGGER insert_' + nom_de_la_table_virtuelle + ' ;\n';
                    }else{
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'l\'opération ' + operation + ' n\'est pas prise en compte'} ));
                    }
                    console.log( 'source_sql=' + source_sql );
                    let obj={
                        "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + ')))))' ,
                        "__xva" : {"source_sql" : source_sql ,"operation_table" : operation}
                    };
                    this.__ig1.envoyer_un_colis_au_worker( obj );
                    return({"__xst" : __xsu});
                }
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    operation_trigger_delete_de_la_table_virtuelle( mat , d ){
        var l01=mat.length;
        var id_svg_conteneur_table=0;
        var nom_de_la_table_virtuelle='';
        var id_bdd_de_la_base_en_cours=0;
        var operation='';
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table_virtuelle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table_virtuelle=mat[i + 1][1];
            }else if(mat[i][1] === 'operation' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                operation=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(id_bdd_de_la_base_en_cours > 0
               && nom_de_la_table_virtuelle !== ''
               && nom_de_la_table_virtuelle.substr( nom_de_la_table_virtuelle.length - 4 , 4 ) === '_fts'
        ){
            let obj=this.#creer_rev_de_la_base_a_partir_de_svg( id_bdd_de_la_base_en_cours );
            if(obj.__xst === __xsu){
                let objrev=this.__ig1.__rev1.rev_tm( obj.__xva );
                if(objrev.__xst === __xsu){
                    let mat1=objrev.__xva;
                    /*
                      afr _fts pour nom_de_la_table_virtuelle
                    */
                    let nom_table_reelle=nom_de_la_table_virtuelle.substr( 0 , nom_de_la_table_virtuelle.length - 4 );
                    let liste_des_champs_de_la_table_virtuelle=this.recupere_les_champs_virtuels( mat1 , nom_de_la_table_virtuelle , nom_table_reelle );
                    /* console.log('liste_des_champs_de_la_table_virtuelle=',liste_des_champs_de_la_table_virtuelle) */
                    let champ_primaire='';
                    for(let i in liste_des_champs_de_la_table_virtuelle){
                        if(liste_des_champs_de_la_table_virtuelle[i].dans_table_reelle === false){
                            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ "' + i + '" n\'est pas dans la table réelle'} ));
                        }
                        if(liste_des_champs_de_la_table_virtuelle[i].est_primaire === true){
                            champ_primaire=i;
                        }
                    }
                    if(champ_primaire === ''){
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ primaire n\'a pas été trouvé !'} ));
                    }
                    console.log( 'champ_primaire=' + champ_primaire );
                    let source_sql='';
                    if(operation === 'creer_trigger_delete'){
                        source_sql+='CREATE TRIGGER delete_' + nom_de_la_table_virtuelle + ' AFTER DELETE ON ' + nom_table_reelle + ' BEGIN  \n';
                        source_sql+='DELETE FROM ' + nom_de_la_table_virtuelle + '\n';
                        source_sql+='WHERE    ' + champ_primaire + ' = OLD.' + champ_primaire + ' ;\n';
                        source_sql+='END;\n';
                    }else if(operation === 'supprimer_trigger_delete'){
                        source_sql+='DROP TRIGGER delete_' + nom_de_la_table_virtuelle + ' ;\n';
                    }else{
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'l\'opération ' + operation + ' n\'est pas prise en compte'} ));
                    }
                    console.log( 'source_sql=' + source_sql );
                    let obj={
                        "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + ')))))' ,
                        "__xva" : {"source_sql" : source_sql ,"operation_table" : operation}
                    };
                    this.__ig1.envoyer_un_colis_au_worker( obj );
                    return({"__xst" : __xsu});
                }
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    insérer_les_donnees_dans_la_table_virtuelle( mat , d ){
        var l01=mat.length;
        var id_svg_conteneur_table=0;
        var nom_de_la_table_virtuelle='';
        var id_bdd_de_la_base_en_cours=0;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_de_la_table_virtuelle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table_virtuelle=mat[i + 1][1];
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(id_bdd_de_la_base_en_cours > 0
               && nom_de_la_table_virtuelle !== ''
               && nom_de_la_table_virtuelle.substr( nom_de_la_table_virtuelle.length - 4 , 4 ) === '_fts'
        ){
            let obj=this.#creer_rev_de_la_base_a_partir_de_svg( id_bdd_de_la_base_en_cours );
            if(obj.__xst === __xsu){
                let objrev=this.__ig1.__rev1.rev_tm( obj.__xva );
                if(objrev.__xst === __xsu){
                    let mat1=objrev.__xva;
                    /*
                      créer_table[
                      nom_de_la_table_virtuelle['rpps_fts'],
                    */
                    let nom_table_reelle=nom_de_la_table_virtuelle.substr( 0 , nom_de_la_table_virtuelle.length - 4 );
                    debugger;
                    let liste_des_champs_de_la_table_virtuelle=this.recupere_les_champs_virtuels( mat1 , nom_de_la_table_virtuelle , nom_table_reelle );
                    /* console.log('liste_des_champs_de_la_table_virtuelle=',liste_des_champs_de_la_table_virtuelle) */
                    let champ_primaire='';
                    for(let i in liste_des_champs_de_la_table_virtuelle){
                        if(liste_des_champs_de_la_table_virtuelle[i].dans_table_reelle === false){
                            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ "' + i + '" n\'est pas dans la table réelle'} ));
                        }
                        if(liste_des_champs_de_la_table_virtuelle[i].est_primaire === true){
                            champ_primaire=i;
                        }
                    }
                    if(champ_primaire === ''){
                        return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : 'le champ primaire n\'a pas été trouvé !'} ));
                    }
                    /* console.log('champ_primaire='+champ_primaire) */
                    let source_sql='';
                    source_sql+='INSERT INTO ' + nom_de_la_table_virtuelle + ' (\n';
                    for(let i in liste_des_champs_de_la_table_virtuelle){
                        source_sql+='  ' + i + ' ,\r\n';
                    }
                    source_sql=source_sql.substr( source_sql , source_sql.length - 3 ) + '\r\n';
                    source_sql+=') SELECT ';
                    for(let i in liste_des_champs_de_la_table_virtuelle){
                        source_sql+='  ' + i + ' ,\r\n';
                    }
                    source_sql=source_sql.substr( source_sql , source_sql.length - 3 ) + '\r\n';
                    source_sql+=' FROM  ' + nom_table_reelle + ';';
                    console.log( 'source_sql=' + source_sql );
                    let obj={
                        "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + id_bdd_de_la_base_en_cours + ')))))' ,
                        "__xva" : {"source_sql" : source_sql ,"operation_table" : 'insérer_les_donnees_dans_la_table_virtuelle'}
                    };
                    this.__ig1.envoyer_un_colis_au_worker( obj );
                    return({"__xst" : __xsu});
                }
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    voir_la_definition_de_la_table( mat , d ){
        this.__ig1.fermer_la_sous_fenetre();
        let id_svg_rectangle_de_la_table=0;
        let nom_de_la_table='';
        for( let i=0 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        let t='';
        t+='<h1>définition de la table</h1>';
        /*  */
        t+='<div class="yy_conteneur_txtara">';
        t+='    <div>\r\n';
        t+=this.__ig1.__fnt1.boutons_rev3( 'cht_rev_source_rev' );
        t+='    </div>\r\n';
        t+='<textarea data-editeur1="rev"  id="cht_rev_source_rev" rows="10" cols="50" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">';
        /* t+=this.__ig1.fi2( texte_rev ); */
        t+='</textarea>';
        t+='</div>\r\n';
        /*  */
        t+='<div class="yy_conteneur_txtara">';
        t+='    <div>\r\n';
        t+=this.__ig1.__fnt1.boutons_edition1( 'cht_genere_source' );
        t+='    </div>\r\n';
        t+='<textarea data-editeur1="source_editeur1"  id="cht_genere_source" rows="10" cols="50" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">';
        /* t+=this.__ig1.fi2( source_sql_de_la_base ); */
        t+='</textarea>';
        t+='</div>\r\n';
        /*  */
        this.__ig1.affiche_sous_fenetre1( t );
        document.getElementById( 'vv_sous_fenetre1' ).style.width='80%';
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modale_gerer_la_table( mat , d ){
        /* element_g_conteneur_de_nom_de_table */
        let id_svg_conteneur_table=-1;
        let id_bdd_de_la_base_en_cours=0;
        let deployer='';
        let scrollTop=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_bdd_de_la_base_en_cours' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base_en_cours=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'scrollTop' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                scrollTop=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'deployer' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                deployer=mat[i + 1][1];
            }
        }
        if(id_svg_conteneur_table < 0){
            debugger;
            return({"__xst" : __xer ,"__xme" : 'id_svg_conteneur_table non trouvé ' + this.__ig1.nl2()});
        }
        let element_g_conteneur_de_nom_de_table=document.getElementById( id_svg_conteneur_table );
        var nom_de_la_table='';
        var id_svg_du_texte=0;
        var element_g_conteneur_de_table=element_g_conteneur_de_nom_de_table;
        /* .parentNode; */
        /* on ne peut pas chercher un tagname #text */
        var liste_des_champs=[];
        var lst=element_g_conteneur_de_table.getElementsByTagName( 'text' );
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].nodeName.toLowerCase() === 'text' && 'texte_de_nom_de_table' === lst[i].getAttribute( 'type_element' )){
                var j=0;
                for( j=0 ; j < lst[i].childNodes.length ; j++ ){
                    if(lst[i].childNodes[j].nodeName.toLowerCase() === '#text'){
                        nom_de_la_table=lst[i].childNodes[j].data;
                        id_svg_du_texte=lst[i].id;
                    }
                }
            }else if('texte_de_champ' === lst[i].getAttribute( 'type_element' )){
                var j=0;
                for( j=0 ; j < lst[i].childNodes.length ; j++ ){
                    if(lst[i].childNodes[j].nodeName.toLowerCase() === '#text'){
                        liste_des_champs.push( {
                                "nom_du_champ" : lst[i].childNodes[j].data ,
                                "id_rectangle_de_champ" : parseInt( lst[i].childNodes[j].parentNode.parentNode.id , 10 ) + 1 ,
                                "id_svg_champ_en_cours" : parseInt( lst[i].childNodes[j].parentNode.parentNode.id , 10 ) ,
                                "espece_du_champ" : lst[i].getAttribute( 'espece_du_champ' )
                            } );
                    }
                }
            }
        }
        if(id_svg_du_texte === 0){
            return({"__xst" : __xer ,"__xme" : 'id_svg_du_texte non trouve' + id_svg_du_texte + this.__ig1.nl2()});
        }
        var t='';
        t+='<h1>gestion de la table</h1>';
        /*
          var cmd='';
          cmd+='m1(n1(__ig1),f1(fermer_la_sous_fenetre()))';
          cmd+='m1(n1(x_ecran_generer_programmes1),f1(entree_module(';
          cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
          cmd+=' chi_id_basedd(' + id_bdd_de_la_base_en_cours + ')';
          cmd+=')))';
          t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >générer le programme</button>';
          
          var cmd='';
          cmd+='m1(n1(__ig1),f1(fermer_la_sous_fenetre()))';
          cmd+='m1(n1(ecran_generer_souches),f1(entree_module(';
          cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
          cmd+=' chi_id_basedd(' + id_bdd_de_la_base_en_cours + '),';
          cmd+=')))';
          t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >générer les requêtes souches</button>';
        */
        t+='<hr />';
        if(deployer !== ''){
            if(deployer === 'changer_le_nom_de_la_table1'){
                t+='<details open  name="modifier_une_table1">';
            }else{
                t+='<details name="modifier_une_table1">';
            }
        }else{
            t+='<details open  name="modifier_une_table1">';
        }
        t+='<summary><h2>changer le nom de la table</h2></summary>';
        t+='<input id="nouveau_nom" type="text" class="yy_input1" value="' + nom_de_la_table + '" autocapitalize="off" />';
        t+='<input id="ancien_nom" type="hidden" value="' + nom_de_la_table + '" autocapitalize="off" />';
        let id_svg_rectangle_de_la_table=0;
        var lst=element_g_conteneur_de_table.getElementsByTagName( 'rect' );
        for( i=0 ; i < lst.length ; i++ ){
            if('rectangle_de_table' === lst[i].getAttribute( 'type_element' )){
                id_svg_rectangle_de_la_table=lst[i].id;
                break;
            }
        }
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(changer_le_nom_de_table_en_base_et_sur_le_svg(';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ')';
        cmd+=' id_svg_du_texte(' + id_svg_du_texte + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >changer dans la base et sur le svg</button>';
        /*  */
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(changer_le_nom_de_table_sur_le_svg(';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ')';
        cmd+=' id_svg_du_texte(' + id_svg_du_texte + ')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" >changer sur le svg</button>';
        t+='<hr />';
        t+='</details>';
        /*  */
        t+='<hr />';
        t+='<details  name="modifier_une_table1">';
        t+='<summary><h3>modifier ses propriétés</h3></summary>';
        var rev='';
        rev+='m1(n1(' + this.moi + '),f1(remplir_les_metas_de_la_table(id_de_la_zone(\'ancien_nom\'),masculin_feminin(1))))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + rev + '">remplir les champs masculin</button>';
        rev+='m1(n1(' + this.moi + '),f1(remplir_les_metas_de_la_table(id_de_la_zone(\'ancien_nom\'),masculin_feminin(0))))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + rev + '">remplir les champs féminin</button>';
        t+='<br />';
        let est_table_virtuelle=0;
        let contient_televersement=0;
        let nouveau_meta=this.#corrige_meta_table( document.getElementById( id_svg_rectangle_de_la_table ).getAttribute( 'meta_rev_de_la_table' ) , {} , nom_de_la_table );
        t+='<div class="yy_edition_champ2">';
        for(let i in this.#liste_des_meta_table){
            let elem1=this.#liste_des_meta_table[i];
            let l_exemple='';
            if(this.#liste_des_meta_table[i].hasOwnProperty( 'exemple' )){
                l_exemple+='<pre style="margin-left:1em;border:1px var(--c_coul_fond3) solid;">' + this.#liste_des_meta_table[i].exemple + '</pre>';
            }
            if(this.#liste_des_meta_table[i].zone_html2 === 'text'){
                t+='<label for="vv_' + this.#liste_des_meta_table[i].nom_du_meta_table + '" class="yy_lib1">';
                t+=elem1.nom_du_meta_table.replace( /_/g , ' ' );
                t+=' : <input class="yy_input1" id="vv_' + this.#liste_des_meta_table[i].nom_du_meta_table + '" type="text" autocapitalize="off" ';
                if(this.#liste_des_meta_table[i].nom_du_meta_table === 'rang_de_la_table'){
                    if(nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table] === ''){
                        t+=' value="0" ';
                    }else{
                        t+=' value="' + nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table] + '" ';
                    }
                }else if(nouveau_meta.hasOwnProperty( this.#liste_des_meta_table[i].nom_du_meta_table )
                       && nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table] !== null
                ){
                    t+=' value="' + nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table].replace( /"/g , '&quot;' ) + '" ';
                    if('est_table_virtuelle' === this.#liste_des_meta_table[i].nom_du_meta_table){
                        est_table_virtuelle=parseInt( nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table] , 10 );
                    }
                }else{
                    t+=' value="" ';
                }
                t+=' size="' + elem1.lng + '" ';
                t+=' />';
                t+=l_exemple;
                t+='</label>';
            }else if(this.#liste_des_meta_table[i].zone_html2 === 'textarea'){
                let contenu='';
                if(nouveau_meta.hasOwnProperty( this.#liste_des_meta_table[i].nom_du_meta_table )){
                    contenu=nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table];
                }
                t+='<details style="min-width:100%;">';
                t+='<summary ' + (contenu === '' ? ( '' ) : ( ' style="color:red;" ' )) + '>' + elem1.nom_du_meta_table.replace( /_/g , ' ' ) + '</summary>';
                if(contenu.trim() !== '' && this.#liste_des_meta_table[i].nom_du_meta_table === 'fonctions_coherence1'){
                    let obj1=this.#objet_conversion_rev_vers_js.c_rev_vers_js( contenu.replace( /¶CRLF¶/g , '\r\n' ).replace( /¶LF¶/g , '\n' ).replace( /¶CR¶/g , '\r' ) , {} );
                    if(obj1.__xst === __xsu){
                        contenu=obj1.__xva;
                    }else{
                        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                    }
                }
                if(contenu.trim() !== '' && this.#liste_des_meta_table[i].nom_du_meta_table === 'fonctions_coherence_sql1'){
                    let tt='créer_table(nom_de_la_table(ma_table),champs(champ(nom_du_champ(`a`),espece_du_champ(INTEGER)),verifier_contrainte(' + contenu.trim().replace( /¶CRLF¶/g , '\r\n' ).replace( /¶LF¶/g , '\n' ).replace( /¶CR¶/g , '\r' ) + ')))';
                    let objtt1=this.__ig1.__rev1.t2m( tt );
                    if(objtt1.__xst === __xsu){
                        let obj0=this.#objet_conversion_rev_vers_sql.c_tab_vers_sql( objtt1.__xva , false , true , '' );
                        if(obj0.__xst === __xsu){
                            let xx1=obj0.__xva.substr( obj0.__xva.indexOf( 'CHECK(' ) ).substr( 6 );
                            /* parenthèse qui ferme le create table *_/ */
                            xx1=xx1.substr( 0 , xx1.lastIndexOf( ')' ) );
                            /* parenthèse qui ferme le check *_/ */
                            xx1=xx1.substr( 0 , xx1.lastIndexOf( ')' ) );
                            contenu=xx1;
                        }
                    }else{
                        contenu='';
                    }
                }
                t+=' : <textarea id="vv_' + this.#liste_des_meta_table[i].nom_du_meta_table + '" autocapitalize="off" rows="5" cols="50">';
                t+=contenu.replace( /"/g , '&quot;' ).replace( /</g , '&lt;' ).replace( />/g , '&gt;' ) + '';
                t+='</textarea>';
                t+=l_exemple;
                t+='</details>';
            }else if(this.#liste_des_meta_table[i].zone_html2 === 'un_zero'){
                let valeur=nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table] === '1' || nouveau_meta[this.#liste_des_meta_table[i].nom_du_meta_table] === 1 ? ( 1 ) : ( 0 );
                t+='<label for="vv_' + this.#liste_des_meta_table[i].nom_du_meta_table + '" class="yy_lib1">';
                t+=elem1.nom_du_meta_table.replace( /_/g , ' ' );
                t+=' : <input type="range" id="vv_' + this.#liste_des_meta_table[i].nom_du_meta_table + '" class="yy_ouinon" min="0" max="1" step="1" value="' + valeur + '">';
                t+='</label>';
            }else{
                debugger;
            }
            t+='<br />';
        }
        t+='</div>';
        /* class="yy_edition_champ2">'; */
        t+='<br />';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_la_table_de_modale(';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + '),';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '\')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >modifier dans le schema</button>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(voir_la_definition_de_la_table(';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + '),';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '\')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__1" rev_clic1="' + cmd + '" >voir la définition de la table</button>';
        t+='</details>';
        /*
          =====================================================================================================
          =====================================================================================================
        */
        t+='<br />';
        t+='<hr />';
        t+='<details name="modifier_une_table1">';
        t+='<summary><h3>ajouter un champ à la table</h3></summary>';
        t+='<div class="yy__0" id="zone_message_ajouter_un_champ"></div>';
        let l_option='';
        let texte__liste_des_genres='';
        let tableau_des_genres=[];
        for(let i in this.__ig1.__liste_des_genres){
            l_option='';
            l_option+='<option';
            if(1 == this.__ig1.__liste_des_genres[i].chi_id_genre){
                l_option+=' selected="true"';
            }
            l_option+=' value="' + this.__ig1.__liste_des_genres[i].chi_id_genre + '"';
            l_option+=' data-genre="' + this.__ig1.fi2( JSON.stringify( this.__ig1.__liste_des_genres[i] ) ) + '"';
            l_option+='>';
            l_option+='(' + this.__ig1.__liste_des_genres[i].chi_id_genre + ')' + this.__ig1.__liste_des_genres[i].chp_nom_genre;
            l_option+='</option>';
            tableau_des_genres.push( [this.__ig1.__liste_des_genres[i].che_ordre_genre,l_option] );
        }
        tableau_des_genres.sort( function( a , b ){
                /* return a[0].localeCompare(b[0]); */
                return(a[0] - b[0]);
        } );
        for( let i=0 ; i < tableau_des_genres.length ; i++ ){
            texte__liste_des_genres+=tableau_des_genres[i][1];
        }
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(selectionner_un_genre(';
        cmd+=' zone_select(vv_genre1),';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '\')';
        cmd+=' zone_du_nom(vv_nom_du_champ)';
        cmd+=')))';
        /*  */
        t+='<label class="yy_lib1">';
        t+='genre: <select id="vv_genre1" rev_change1="' + cmd + '" style="width:10em;">' + texte__liste_des_genres + '</select>';
        t+='</label>';
        t+='';
        /*  */
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(maj_typologie(';
        cmd+=' nom_zone(chp_prefixe_genre),';
        cmd+=' nom_zone_du_champ(nom_du_champ),';
        cmd+=' nom_zone_de_la_table(nouveau_nom),';
        cmd+=')))';
        t+='<label class="yy_lib1">';
        t+='typologie : ';
        t+='<select id="chp_prefixe_genre" rev_change1="' + cmd + '" style="width:10em;">';
        t+='<option value="">choisissez une typologie</option>';
        t+='<option value="chi">index entier (chi) integer[n]</option>';
        t+='<option value="cht">texte (cht) text</option>';
        t+='<option value="che">entier (che) integer[n]</option>';
        t+='<option value="chx">référence croisée (chx) integer[n]</option>';
        t+='<option value="chp">phrase (chp) varchar(n)</option>';
        t+='<option value="chd">date heure (chd) text(23) YYYY-MM-DD HH:MM:SS.SSS</option>';
        t+='<option value="chc">couleur (chc) varchar(n)</option>';
        t+='<option value="chn">numérique (chn) float</option>';
        t+='<option value="chu">choix unique (chu) integer(n)</option>';
        t+='<option value="chm">choix multiple (chm) text</option>';
        t+='<option value="cho">mot (cho) character(n)</option>';
        t+='<option value="cha">date character(10)</option>';
        t+='<option value="chh">heure character(8)</option>';
        t+='<option value="chb">blob (chb) blob</option>';
        t+='<option value="ch?">inconnue (ch?)</option>';
        t+='</select>';
        t+='</label>';
        /*  */
        t+='<label class="yy_lib1">nom : ';
        t+='<input id="vv_nom_du_champ" type="text" value="" autocapitalize="off" class="yy_input1" aria-autocomplete="list" />';
        t+='</label>';
        /*  */
        t+='<label class="yy_lib1">espece  : <input id="chp_espece_genre" type="text" value="" autocapitalize="off" maxlength="32" size="7" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:6em;" /></label>';
        /*  */
        t+='<label class="yy_lib1">longueur : <input id="che_longueur_genre" type="text" value="" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:6em;" /></label>';
        t+='<label class="yy_lib1">primary_key <input id="che_est_primaire_genre" type="checkbox" /></label>';
        t+='<label class="yy_lib1">non nulle <input id="che_est_obligatoire_genre" type="checkbox" /></label>';
        t+='<label class="yy_lib1">auto increment <input id="che_est_incrément_genre" type="checkbox" /></label>';
        t+='<label class="yy_lib1">a une valeur par défaut <input id="che_a_init_genre" type="checkbox" /></label>';
        t+='<label class="yy_lib1">type caractère <input id="che_init_est_mot_genre" type="checkbox" /></label>';
        t+='<label class="yy_lib1">valeur : <input id="cht_valeur_init_genre" type="text" value="" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:11em;" /></label>';
        /*
          =====================================================================================================
        */
        t+='<label class="yy_lib1">nom bref : <input type="text" id="meta_ajouter__nom_bref_du_champ" value="A faire ..." autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:10em;" />';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_nom_xxx_du_champ(';
        cmd+=' nom_de_la_zone(meta_ajouter__nom_bref_du_champ),';
        cmd+=' mode(nouveau_champ)';
        cmd+=' zone_du_champ(vv_nom_du_champ)';
        cmd+=' meta_champ(bref)';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >modifier</button>';
        t+='</label>';
        /*  */
        t+='<label class="yy_lib1">libelle_du_champ : <input type="text" id="meta_ajouter__libelle_du_champ" value="A faire ..." autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:10em;"/>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modifier_nom_xxx_du_champ(';
        cmd+=' nom_de_la_zone(meta_ajouter__libelle_du_champ),';
        cmd+=' mode(nouveau_champ)';
        cmd+=' zone_du_champ(vv_nom_du_champ)';
        cmd+=' meta_champ(bref)';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >modifier</button>';
        t+='</label>';
        t+='<label class="yy_lib1">entete_distant_du_champ : <input type="text" id="meta_ajouter__entete_distant_du_champ" value="" autocapitalize="off" aria-autocomplete="list" class="yy_input1" style="width:10em;" /></label>';
        /* t+='<label class="yy_lib1">suggestion_du_champ : <input type="text" id="meta_ajouter__suggestion_du_champ" value="" autocapitalize="off" /></label>'; */
        t+='<br />libelle_grandeur : <input type="text" id="meta_ajouter__libelle_grandeur" value="" autocapitalize="off" />';
        t+='<br />chi_id_parametre : <input type="text" id="meta_ajouter__chi_id_parametre" value="" autocapitalize="off" />';
        t+='<br />masquer_champ_dans_svg : <input id="masquer_champ_dans_svg" type="checkbox" />';
        t+='<br />est_pas_cascade_quand_maj : <input id="est_pas_cascade_quand_maj" type="checkbox" />';
        t+='<br />decimal_peut_etre_negatif : <input id="decimal_peut_etre_negatif" type="checkbox" />';
        t+='<br />refe_enfant_droite : <input id="refe_enfant_droite" type="checkbox" />';
        t+='<br />refe_parent_gauche : <input id="refe_parent_gauche" type="checkbox" />';
        t+='<br />est_libelle_lien : <input id="est_libelle_lien" type="checkbox" />';
        t+='<br />description_du_champ : <textarea rows="3" cols="50" id="meta_ajouter__description_du_champ" autocapitalize="off"></textarea>';
        t+='<br />';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(ajouter_un_champ_de_modale(';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + '),';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' ).replace( /"/g , '&quot;' ) + '\')';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >ajouter ce champ à la table du schéma</button>';
        t+='</details>';
        /*
          =====================================================================================================
          =====================================================================================================
        */
        t+='<br />';
        t+='<hr />';
        t+='<details name="modifier_une_table1">';
        t+='<summary><h3>ajouter un index</h3></summary>';
        t+='nom : <input id="nom_de_l_index" type="text" value="idx_" autocapitalize="off" />';
        t+='<br />';
        t+='liste des champs : <input id="liste_des_champs_de_l_index" type="text" value="" disabled style="width:90%;" autocapitalize="off"/>';
        t+='<br />';
        t+='<button class="yy_b1 yy__0" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(raz_liste_des_champs_de_l_index(';
        t+=' nom_du_champ(liste_des_champs_de_l_index)';
        t+=')))" >raz</button>';
        for( i=0 ; i < liste_des_champs.length ; i++ ){
            t+='<button class="yy_b1 yy__3" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(ajouter_un_champ_a_l_index_dans_modale(';
            t+='  nom_du_champ(\'' + liste_des_champs[i].nom_du_champ + '\'),';
            t+=')))" >' + liste_des_champs[i].nom_du_champ + '</button>';
        }
        t+='<br />message de l\'index : <input id="message_de_l_index" type="text" value="" autocapitalize="off" />';
        t+='<br />unique  : <input type="checkbox" id="unique" />';
        t+='<br />';
        t+='<br />';
        t+='<button class="yy_b1 yy__3" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(ajouter_l_index_dans_modale(';
        t+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + '),';
        t+=')))" >ajouter cet index</button>';
        /*  */
        t+='<br />';
        t+='<br />';
        t+='<hr />';
        t+='</details>';
        t+='<hr />';
        /*
          =====================================================================================================
        */
        t+='<details name="modifier_une_table1">';
        t+='<summary><h3>opérations</h3></summary>';
        t+='<br /><br />';
        t+='<button class="yy_b1 yy__0" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(';
        t+=' supprimer_la_table_de_modale(';
        t+='  id_svg_conteneur_table(' + id_svg_conteneur_table + '),';
        t+='  nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        t+=' )';
        t+='))';
        t+='" >supprimer cette table du schéma</button>';
        /*
        */
        t+='<br /><br />';
        t+='<button class="yy_b1 yy__1" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(ajouter_la_table_en_base_de_modale(';
        t+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
        t+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + '),';
        t+=')))';
        t+='" >ajouter la table dans la base physique</button>';
        /*
        */
        t+='<br /><br />';
        t+='<button class="yy_b1 yy__0" rev_clic1="';
        t+='m1(n1(' + this.moi + '),f1(supprimer_la_table_en_base_de_modale(';
        t+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        t+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ' ),';
        t+=')))';
        t+='" >supprimer la table de la base physique</button>';
        /*
        */
        t+='<br /><br />';
        t+='<button class="yy_b1 yy__2" rev_clic1="';
        t+='pm1(m1(n1(' + this.moi + '),f1(compter_le_nombre_d_enregistrements(';
        t+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        t+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ' ),';
        t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
        t+='))))';
        t+='" >compter le nombre d enregistrements</button>';
        if(est_table_virtuelle === 1){
            t+='<hr /><br />';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(insérer_les_donnees_dans_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=')))';
            t+='" >insérer les donnees dans la table virtuelle</button>';
            t+='<table border="1">';
            /*
            */
            t+='<tr>';
            t+='<td>trigger</td>';
            t+='<td>créer</td>';
            t+='<td>supprimer</td>';
            t+='</tr>';
            /*
              delete
            */
            t+='<tr>';
            /*  */
            t+='<td>delete</td>';
            /*  */
            t+='<td>';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(operation_trigger_delete_de_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=' operation(creer_trigger_delete),';
            t+=')))';
            t+='" >creer le trigger delete</button>';
            t+='</td>';
            /*  */
            /*  */
            t+='<td>';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(operation_trigger_delete_de_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=' operation(supprimer_trigger_delete),';
            t+=')))';
            t+='" >supprimer le trigger delete</button>';
            t+='</td>';
            /*  */
            t+='</tr>';
            /*
            */
            /*
              update
            */
            t+='<tr>';
            /*  */
            t+='<td>update</td>';
            /*  */
            t+='<td>';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(operation_trigger_update_de_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=' operation(creer_trigger_update),';
            t+=')))';
            t+='" >creer le trigger update</button>';
            t+='</td>';
            /*  */
            /*  */
            t+='<td>';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(operation_trigger_update_de_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=' operation(supprimer_trigger_update),';
            t+=')))';
            t+='" >supprimer le trigger update</button>';
            t+='</td>';
            /*  */
            t+='</tr>';
            /*
              insert
            */
            t+='<tr>';
            /*  */
            t+='<td>insert</td>';
            /*  */
            t+='<td>';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(operation_trigger_insert_de_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=' operation(creer_trigger_insert),';
            t+=')))';
            t+='" >creer le trigger insert</button>';
            t+='</td>';
            /*  */
            /*  */
            t+='<td>';
            t+='<button class="yy_b1 yy__4" rev_clic1="';
            t+='m1(n1(' + this.moi + '),f1(operation_trigger_insert_de_la_table_virtuelle(';
            t+=' nom_de_la_table_virtuelle(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            t+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
            t+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + ' ),';
            t+=' operation(supprimer_trigger_insert),';
            t+=')))';
            t+='" >supprimer le trigger insert</button>';
            t+='</td>';
            /*  */
            t+='</tr>';
            /*
            */
            t+='</table>';
            /*
            */
            t+='<br /><br />';
        }
        t+='<hr />';
        t+='</details>';
        t+='<hr />';
        /*
        */
        t+='<details name="modifier_une_table1">';
        t+='<summary><h3>ordonner les champs dans la bdd</h3></summary>';
        t+='<table><tr>';
        t+='<th>original</th>';
        t+='<th>modifié<br /><span style="color:red;">glisser / déplacer avec la souris</span></th><th>action</th>';
        t+='</tr>';
        t+='<tr><td>';
        t+='<ul id="ordre_original">';
        for( i=0 ; i < liste_des_champs.length ; i++ ){
            t+='<li ';
            t+=' data-id_rectangle_champ="' + liste_des_champs[i].id_rectangle_de_champ + '"';
            t+='>' + liste_des_champs[i].nom_du_champ;
            t+='</li>';
        }
        t+='</ul>';
        t+='</td><td style="text-align:center;">';
        /*
        */
        t+='<ul id="ordre_modifie" >';
        for( i=0 ; i < liste_des_champs.length ; i++ ){
            t+='<li ';
            t+=' data-id_rectangle_champ="' + liste_des_champs[i].id_rectangle_de_champ + '"';
            t+='>' + liste_des_champs[i].nom_du_champ + '</li>';
        }
        t+='</ul>';
        t+='</td><td>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(bouton_ordonner_les_champs_en_base_et_sur_le_svg(';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ' ),';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '">ordonner dans la base et ici</button>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(bouton_ordonner_les_champs_sur_svg_uniquement(';
        cmd+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        cmd+=' id_svg_rectangle_de_la_table(' + id_svg_rectangle_de_la_table + ' ),';
        cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ' ),';
        cmd+=')))';
        t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '">ordonner ici uniquement</button>';
        t+='</td></tr></table>';
        t+='</details>';
        t+='<hr />';
        /*
          
        */
        if(deployer === 'operations_sur_champs1'){
            t+='<details open name="modifier_une_table1">';
        }else{
            t+='<details name="modifier_une_table1">';
        }
        t+='<summary><h3>opérations sur les champs </h3></summary>';
        t+='<table id="vv_operations_sur_champ1"><tr>';
        t+='<th>champs</th>';
        t+='<th>action / aff/masq / lib lien</th>';
        t+='<th title="nom_bref">nom_bref</th>';
        t+='<th title="libelle">libelle</th>';
        t+='</tr>';
        /* nom_du_champ : lst[i].childNodes[j].data , id_rectangle_de_champ : */
        for( i=0 ; i < liste_des_champs.length ; i++ ){
            let le_champ=liste_des_champs[i];
            let attr=document.getElementById( le_champ.id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' );
            let obj1=this.__ig1.__rev1.t2m( attr );
            if(obj1.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : 'impossible de décoder le meta du champ ' + le_champ.nom_du_champ + ' "' + attr + '"' + this.__ig1.nl2()});
            }
            let masquer_champ_dans_svg=0;
            let est_libelle_lien=0;
            let nom_bref_du_champ='';
            let libelle_du_champ='';
            let longueur_du_champ='';
            for( let i=0 ; i < obj1.__xva.length ; i++ ){
                if(obj1.__xva[i][1] === 'masquer_champ_dans_svg'
                       && obj1.__xva[i][2] === 'f'
                       && obj1.__xva[i][8] === 1
                       && obj1.__xva[i + 1][2] === 'c'
                ){
                    masquer_champ_dans_svg=parseInt( obj1.__xva[i + 1][1] , 10 );
                }else if(obj1.__xva[i][1] === 'est_libelle_lien'
                       && obj1.__xva[i][2] === 'f'
                       && obj1.__xva[i][8] === 1
                       && obj1.__xva[i + 1][2] === 'c'
                ){
                    est_libelle_lien=parseInt( obj1.__xva[i + 1][1] , 10 );
                }else if(obj1.__xva[i][1] === 'nom_bref_du_champ'
                       && obj1.__xva[i][2] === 'f'
                       && obj1.__xva[i][8] === 1
                       && obj1.__xva[i + 1][2] === 'c'
                ){
                    nom_bref_du_champ=obj1.__xva[i + 1][1];
                }else if(obj1.__xva[i][1] === 'libelle_du_champ'
                       && obj1.__xva[i][2] === 'f'
                       && obj1.__xva[i][8] === 1
                       && obj1.__xva[i + 1][2] === 'c'
                ){
                    libelle_du_champ=obj1.__xva[i + 1][1];
                }else if(obj1.__xva[i][1] === 'longueur_du_champ'
                       && obj1.__xva[i][2] === 'f'
                       && obj1.__xva[i][8] === 1
                       && obj1.__xva[i + 1][2] === 'c'
                ){
                    longueur_du_champ=obj1.__xva[i + 1][1];
                }
            }
            t+='<tr>';
            t+='<td>';
            t+=le_champ.nom_du_champ + '(' + longueur_du_champ + ')';
            t+='</td>';
            /*
            */
            t+='<td>';
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(modale_modifier_le_champ(';
            cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')  ';
            cmd+=' id_svg_champ_en_cours(' + le_champ.id_svg_champ_en_cours + ')  ';
            cmd+=' nom_du_champ(\'' + le_champ.nom_du_champ + '\') ';
            cmd+=' nom_de_la_table(\'' + nom_de_la_table + '\') ';
            cmd+=')))';
            t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '" >éditer</button>';
            /*
            */
            let par1='';
            par1+=' id_rectangle_de_champ(' + le_champ.id_rectangle_de_champ + '),';
            par1+=' id_svg_conteneur_table(' + id_svg_conteneur_table + '),';
            par1+=' id_bdd_de_la_base_en_cours(' + id_bdd_de_la_base_en_cours + '),';
            /*
              masquer_champ_dans_svg
            */
            var txtl1='masquer';
            var clsl1='yy__3';
            if(masquer_champ_dans_svg === 1){
                txtl1='afficher';
                clsl1='yy__1';
            }
            t+='<button class="yy_b1 ' + clsl1 + '" rev_clic1="m1(n1(' + this.moi + '),f1(masquer_ou_afficher_le_champ(' + par1 + ')))" >' + txtl1 + '</button>';
            /*
              est_libelle_lien
            */
            var txtl1='non';
            var clsl1='yy__3';
            if(est_libelle_lien === 1){
                txtl1='oui';
                clsl1='yy__1';
            }
            t+='<button class="yy_b1 ' + clsl1 + '" rev_clic1="m1(n1(' + this.moi + '),f1(basculer_est_libelle_lien(' + par1 + ')))" >' + txtl1 + '</button>';
            t+='</td>';
            /*  */
            t+='<td style="text-align:center;">';
            /*  */
            t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(v_svg_bdd1),f1(modifier_nom_xxx_du_champ(';
            t+='nom_de_la_zone(valeur_avant_bref_' + i + ')';
            t+=',nom_du_champ(\'' + le_champ.nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
            t+=',meta_champ(bref) nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'))))" title="construire le bref à partir du nom du champ">C</button>';
            t+='<input id="valeur_avant_bref_' + i + '" type="text" data-opsc_nom_bref_avant="' + nom_bref_du_champ.replace( /"/g , '&quot;' ) + '" data-par1="' + par1 + '" value="' + nom_bref_du_champ.replace( /"/g , '&quot;' ) + '" class="yy_input1" autocapitalize="off" style="max-width:11em;" />';
            /*  */
            t+='</td>';
            /*  */
            t+='<td style="text-align:center;">';
            /*  */
            t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(v_svg_bdd1),f1(modifier_nom_xxx_du_champ(';
            t+='nom_de_la_zone(valeur_avant_libelle_' + i + ')';
            t+=',nom_du_champ(\'' + le_champ.nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
            t+=',meta_champ(bref) nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'))))" title="construire le bref à partir du nom du champ">C</button>';
            t+='<input id="valeur_avant_libelle_' + i + '" type="text" data-opsc_nom_libelle_avant="' + libelle_du_champ.replace( /"/g , '&quot;' ) + '" data-par1="' + par1 + '"  value="' + libelle_du_champ.replace( /"/g , '&quot;' ) + '" class="yy_input1" autocapitalize="off" style="max-width:11em;" />';
            /*  */
            t+='</td>';
            /*  */
            t+='</tr>';
        }
        t+='<tr>';
        t+='<td></td>';
        t+='<td></td>';
        t+='<td colspan="2">';
        t+='<button class="yy_b1 ' + clsl1 + '" rev_clic1="m1(n1(' + this.moi + '),f1(operations_sur_champs1(nom_zone(vv_operations_sur_champ1))))" >modifier les libellés</button>';
        t+='</td>';
        t+='</tr>';
        t+='</table>';
        t+='</details>';
        /*
          
        */
        t+='<hr />';
        this.__ig1.affiche_sous_fenetre1( t );
        let options1={
            "hauteur_max_en_vh" : 70 ,
            "largeur_max" : /* entre 20 et 80 */'400px' ,
            "afficher_le_bouton_supprimer" : /* 'calc(100% - 50px)', */false ,
            "fonction_appelee_apres_action" : this.action_sur_tri ,
            "arborescent" : false ,
            "class_du_bouton_deplacer" : 'yy_b1'
        };
        let options2={
            "triable" : false ,
            "hauteur_max_en_vh" : 70 ,
            "largeur_max" : /* entre 20 et 80 */'400px' ,
            "afficher_le_bouton_supprimer" : /* 'calc(100% - 50px)', */false ,
            "fonction_appelee_apres_action" : this.action_sur_tri ,
            "arborescent" : false ,
            "class_du_bouton_deplacer" : 'yy_b1'
        };
        import( '/f0?n0=_tri_arbre1_c.js&__version=' + this.__ig1.__version ).then( ( m ) => {
                /* debugger */
                let aa=new m['_tri_arbre1']( this );
                aa.construire_arbre( 'ordre_modifie' , options1 );
                let bb=new m['_tri_arbre1']( this );
                bb.construire_arbre( 'ordre_original' , options1 );
        } );
        if(scrollTop > 0){
            setTimeout( () => {
                    document.getElementById( 'vv_sous_fenetre1' ).scrollTop=scrollTop;
                } , 5 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    operations_sur_champs1( mat , d ){
        let nom_zone='';
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_zone=mat[i + 1][1];
            }
        }
        if(nom_zone === ''){
            return({"__xst" : __xer ,"__xme" : this.__ig1.__nl2()});
        }
        let id_svg_conteneur_table='';
        let lst1=document.getElementById( nom_zone ).querySelectorAll( '[data-opsc_nom_bref_avant]' );
        for( let i=0 ; i < lst1.length ; i++ ){
            if(lst1[i].getAttribute( 'data-opsc_nom_bref_avant' ) !== lst1[i].value){
                let par1=lst1[i].getAttribute( 'data-par1' );
                let obj1=this.__ig1.__rev1.t2m( par1 );
                if(obj1.__xst !== __xsu){
                    return obj1;
                }
                let id_rectangle_de_champ='';
                let l01=obj1.__xva.length;
                for( let i=1 ; i < l01 ; i=obj1.__xva[i][12] ){
                    if(obj1.__xva[i][1] === 'id_rectangle_de_champ'
                           && obj1.__xva[i][2] === 'f'
                           && obj1.__xva[i][8] === 1
                           && obj1.__xva[i + 1][2] === 'c'
                    ){
                        id_rectangle_de_champ=obj1.__xva[i + 1][1];
                    }else if(obj1.__xva[i][1] === 'id_svg_conteneur_table'
                           && obj1.__xva[i][2] === 'f'
                           && obj1.__xva[i][8] === 1
                           && obj1.__xva[i + 1][2] === 'c'
                    ){
                        id_svg_conteneur_table=obj1.__xva[i + 1][1];
                    }
                }
                let obj=this.#corrige_meta_champ( /*  */ document.getElementById( id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' ) , {"nom_bref_du_champ" : lst1[i].value} , null );
                if(obj.__xst !== __xsu){
                    return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
                }
                this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_rectangle_de_champ].proprietes.donnees_rev_du_champ=obj.texte;
            }
        }
        let lst2=document.getElementById( nom_zone ).querySelectorAll( '[data-opsc_nom_libelle_avant]' );
        for( let i=0 ; i < lst2.length ; i++ ){
            if(lst2[i].getAttribute( 'data-opsc_nom_libelle_avant' ) !== lst2[i].value){
                let par1=lst2[i].getAttribute( 'data-par1' );
                let obj1=this.__ig1.__rev1.t2m( par1 );
                if(obj1.__xst !== __xsu){
                    return obj1;
                }
                let id_rectangle_de_champ='';
                let l01=obj1.__xva.length;
                for( let i=1 ; i < l01 ; i=obj1.__xva[i][12] ){
                    if(obj1.__xva[i][1] === 'id_rectangle_de_champ'
                           && obj1.__xva[i][2] === 'f'
                           && obj1.__xva[i][8] === 1
                           && obj1.__xva[i + 1][2] === 'c'
                    ){
                        id_rectangle_de_champ=obj1.__xva[i + 1][1];
                    }else if(obj1.__xva[i][1] === 'id_svg_conteneur_table'
                           && obj1.__xva[i][2] === 'f'
                           && obj1.__xva[i][8] === 1
                           && obj1.__xva[i + 1][2] === 'c'
                    ){
                        id_svg_conteneur_table=obj1.__xva[i + 1][1];
                    }
                }
                let obj=this.#corrige_meta_champ( /*  */ document.getElementById( id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' ) , {"libelle_du_champ" : lst2[i].value} , null );
                if(obj.__xst !== __xsu){
                    return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
                }
                this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_rectangle_de_champ].proprietes.donnees_rev_du_champ=obj.texte;
            }
        }
        let scrlTop=document.getElementById( 'vv_sous_fenetre1' ).scrollTop;
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        /* id_svg_conteneur_table */
        var obj1=this.__ig1.__rev1.rev_tm( 'id_svg_conteneur_table(' + id_svg_conteneur_table + '),scrollTop(' + scrlTop + '),deployer(operations_sur_champs1)' );
        if(obj1.__xst === __xsu){
            this.modale_gerer_la_table( obj1.__xva , 0 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    masquer_ou_afficher_le_champ( mat , d ){
        let id_rectangle_de_champ=0;
        let id_svg_conteneur_table=0;
        let masquer_champ_dans_svg=0;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'id_rectangle_de_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_rectangle_de_champ=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let etat_futur_champ_masque=document.getElementById( id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' ).indexOf( 'masquer_champ_dans_svg(1)' ) >= 0 ? ( 0 ) : ( 1 );
        let obj=this.#corrige_meta_champ( /*  */ document.getElementById( id_rectangle_de_champ ).getAttribute( 'donnees_rev_du_champ' ) , {"masquer_champ_dans_svg" : etat_futur_champ_masque} , null );
        if(obj.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
        }
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_rectangle_de_champ].proprietes.donnees_rev_du_champ=obj.texte;
        if(etat_futur_champ_masque === 1){
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_rectangle_de_champ - 1].proprietes.style='display:none;';
        }else{
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_rectangle_de_champ - 1].proprietes.style='display:inline;';
        }
        let scrlTop=document.getElementById( 'vv_sous_fenetre1' ).scrollTop;
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        /* id_svg_conteneur_table */
        var obj1=this.__ig1.__rev1.rev_tm( 'id_svg_conteneur_table(' + id_svg_conteneur_table + '),scrollTop(' + scrlTop + ')' );
        if(obj1.__xst === __xsu){
            this.modale_gerer_la_table( obj1.__xva , 0 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #svg_ajuster_la_largeur_de_la_base( id_svg_de_la_base_en_cours ){
        var id_bdd_de_la_base_en_cours=parseInt( document.getElementById( id_svg_de_la_base_en_cours ).getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 );
        /*
          for( var i in this.#arbre[id_bdd_de_la_base_en_cours].arbre_svg){
          var el=this.#arbre[id_bdd_de_la_base_en_cours].arbre_svg[i];
          if(el.proprietes.type_element==="conteneur_de_table"){
          this.#svg_ajuster_largeur_de_table(el.id);
          
          }
          
          }
        */
        var indiceRectangle=parseInt( id_svg_de_la_base_en_cours , 10 ) + 1;
        var element_rectangle=document.getElementById( indiceRectangle );
        /*
          
          on fait disparaître le rectangle de la base pour obtenir la taille du groupe
        */
        try{
            element_rectangle.style.display='none';
        }catch(e){
            debugger;
        }
        var temp=document.getElementById( id_svg_de_la_base_en_cours ).getBBox();
        var groupe_apres_modifications={"x" : temp.x ,"y" : temp.y ,"width" : temp.width ,"height" : temp.height};
        element_rectangle.setAttribute( 'x' , Math.floor( groupe_apres_modifications.x - 1 * this.#taille_bordure ) );
        element_rectangle.setAttribute( 'y' , Math.floor( groupe_apres_modifications.y - 1 * this.#taille_bordure ) );
        element_rectangle.setAttribute( 'width' , Math.ceil( groupe_apres_modifications.width + 2 * this.#taille_bordure ) );
        var hauteur_du_carre_de_la_base=Math.ceil( groupe_apres_modifications.height + 2 * this.#taille_bordure );
        if(hauteur_du_carre_de_la_base < 2 * this.#hauteur_de_boite){
            hauteur_du_carre_de_la_base=2 * this.#hauteur_de_boite;
        }
        element_rectangle.setAttribute( 'height' , hauteur_du_carre_de_la_base );
        /*
          
          on fait réaparaître le rectangle de la base
        */
        element_rectangle.style.display='';
    }
    /*
      
      =============================================================================================================
      function svg_ajuster_largeur_de_table
    */
    #svg_ajuster_largeur_de_table( indice_svg_table_en_cours ){
        var gparent=document.getElementById( indice_svg_table_en_cours );
        var lst=gparent.getElementsByTagName( 'rect' );
        /* on masque tous les rectangles */
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'rectangle_de_table'
                       || lst[i].getAttribute( 'type_element' ) === 'rectangle_de_nom_de_table'
                       || lst[i].getAttribute( 'type_element' ) === 'rectangle_d_index'
                       || lst[i].getAttribute( 'type_element' ) === 'rectangle_de_champ'
                ){
                    lst[i].style.display='none';
                }
            }
        }
        /* on les réaffiche tous */
        var temp=gparent.getBBox();
        var largeur=parseInt( temp.width , 10 ) + 1 + this.#taille_bordure;
        if(largeur < 40){
            largeur=40;
        }
        var position_gauche_de_la_table=0;
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'rectangle_de_table'){
                    lst[i].setAttribute( 'width' , largeur + 2 * this.#taille_bordure );
                    position_gauche_de_la_table=parseInt( lst[i].parentElement.getAttribute( 'decallage_x' ) , 10 );
                }else if(lst[i].getAttribute( 'type_element' ) === 'rectangle_de_nom_de_table'
                       || lst[i].getAttribute( 'type_element' ) === 'rectangle_d_index'
                       || lst[i].getAttribute( 'type_element' ) === 'rectangle_de_champ'
                ){
                    lst[i].setAttribute( 'width' , largeur );
                }
                lst[i].style.display='';
            }
        }
        /*
          
          mise à jour de la position des liens aval
        */
        var lst=this.#svg_dessin.getElementById( this.#id_svg_de_la_base_en_cours ).getElementsByTagName( 'path' );
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'reference_croisée'
                       && lst[i].getAttribute( 'id_svg_parent_table' ) == indice_svg_table_en_cours
                ){
                    var d=lst[i].getAttribute( 'd' );
                    var ancien_chemin=lst[i].getAttribute( 'd' );
                    var tab_chemin=ancien_chemin.split( ' ' );
                    tab_chemin[6]=position_gauche_de_la_table + largeur + 30;
                    tab_chemin[8]=position_gauche_de_la_table + largeur + 2 * this.#taille_bordure;
                    var nouveau_chemin=tab_chemin.join( ' ' );
                    lst[i].setAttribute( 'd' , nouveau_chemin );
                    this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[lst[i].id].proprietes.d=nouveau_chemin;
                }
            }
        }
        var j={};
        for(j in this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours]){
            if(this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j] !== null
                   && indice_svg_table_en_cours === this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].id_svg_parent_table
            ){
                this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].p2[0]=position_gauche_de_la_table + largeur + 2 * this.#taille_bordure;
            }
        }
        this.#svg_ajuster_la_largeur_de_la_base( this.#id_svg_de_la_base_en_cours );
    }
    /*
      
      =============================================================================================================
      function supprimer_recursivement_les_elements_de_l_arbre
    */
    #supprimer_recursivement_les_elements_de_l_arbre( id_bdd , id_parent , contexte ){
        var i={};
        for(i in this.#arbre[id_bdd].arbre_svg){
            if(this.#arbre[id_bdd].arbre_svg[i] !== null && this.#arbre[id_bdd].arbre_svg[i].id_parent === id_parent){
                this.#supprimer_recursivement_les_elements_de_l_arbre( id_bdd , this.#arbre[id_bdd].arbre_svg[i].id , contexte );
            }
        }
        if(this.#arbre[id_bdd].arbre_svg[id_parent].proprietes
               && this.#arbre[id_bdd].arbre_svg[id_parent].proprietes.type_element
               && this.#arbre[id_bdd].arbre_svg[id_parent].proprietes.type_element === "rectangle_de_champ"
               && this.#arbre[id_bdd].arbre_svg[id_parent].proprietes.donnees_rev_du_champ
               && this.#arbre[id_bdd].arbre_svg[id_parent].proprietes.donnees_rev_du_champ.indexOf( 'references(' )
        ){
            /*
              si on supprime un champ qui a des parents, il faut supprimer dens l'arbre le path correspondant
            */
            var id_svg_champ_en_cours=this.#arbre[id_bdd].arbre_svg[id_parent].proprietes.id_svg_champ_en_cours;
            var id_svg_conteneur_table=this.#arbre[id_bdd].arbre_svg[id_parent].proprietes.id_svg_conteneur_table;
            for(let j in this.#svg_tableaux_des_references_amont_aval[id_bdd]){
                if(this.#svg_tableaux_des_references_amont_aval[id_bdd][j]
                       && id_svg_conteneur_table === this.#svg_tableaux_des_references_amont_aval[id_bdd][j].id_svg_enfant_table
                       && id_svg_champ_en_cours === this.#svg_tableaux_des_references_amont_aval[id_bdd][j].id_svg_enfant_champ
                ){
                    var id_du_path=this.#svg_tableaux_des_references_amont_aval[id_bdd][j].id_du_path;
                    this.#arbre[id_bdd].arbre_svg[id_du_path]=null;
                    this.#svg_tableaux_des_references_amont_aval[id_bdd][j]=null;
                }
            }
            /*
              si on supprime un champ qui a des enfants, il faut supprimer ses enfants
            */
            for(let j in this.#svg_tableaux_des_references_amont_aval[id_bdd]){
                if(this.#svg_tableaux_des_references_amont_aval[id_bdd][j]
                       && id_svg_conteneur_table === this.#svg_tableaux_des_references_amont_aval[id_bdd][j].id_svg_parent_table
                       && id_svg_champ_en_cours === this.#svg_tableaux_des_references_amont_aval[id_bdd][j].id_svg_parent_champ
                ){
                    if(contexte === 'tri_des_champs'){
                    }else{
                        this.#supprimer_recursivement_les_elements_de_l_arbre( id_bdd , this.#svg_tableaux_des_references_amont_aval[id_bdd][j].id_svg_enfant_champ , contexte );
                    }
                }
            }
        }
        this.#arbre[id_bdd].arbre_svg[id_parent]=null;
    }
    /*
      =============================================================================================================
    */
    modifier_la_base_de_modale( mat , d ){
        let id_svg_rectangle_de_la_base=-1;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_la_base' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_base=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(id_svg_rectangle_de_la_base >= 0){
            let texte_rev=document.getElementById( id_svg_rectangle_de_la_base ).getAttribute( 'donnees_rev_meta_de_la_base' );
            let nouveau_meta=this.#corrige_meta_base( texte_rev , {
                "default_charset" : document.getElementById( 'vv_meta_default_charset' ).value ,
                "collate" : document.getElementById( 'vv_meta_collate' ).value
            } );
            console.log( '%c on met à jour donnees_rev_meta_de_la_base avec nouveau_meta.texte=' + nouveau_meta.texte , 'background:hotpink;' );
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_de_la_base].proprietes.donnees_rev_meta_de_la_base=nouveau_meta.texte;
            this.__ig1.fermer_la_sous_fenetre();
            this.#dessiner_le_svg();
        }else{
            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modifier_la_table_de_modale( mat , d ){
        /* id_svg_rectangle_de_la_table , nom_de_la_table ]{ */
        let id_svg_rectangle_de_la_table='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        let obj={};
        for(let i in this.#liste_des_meta_table){
            if(this.#liste_des_meta_table[i].nom_du_meta_table === 'fonctions_coherence1'){
                let source_js=document.getElementById( 'vv_' + this.#liste_des_meta_table[i].nom_du_meta_table ).value;
                if(source_js.trim() !== ''){
                    let le_parseur=window.acorn.Parser;
                    let tableau_des_commentaires_js=[];
                    let obj0=null;
                    try{
                        obj0=le_parseur.parse( source_js , {"ecmaVersion" : 'latest' ,"sourceType" : 'module' ,"ranges" : false ,"onComment" : tableau_des_commentaires_js} );
                    }catch(e){
                        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2( e )});
                    }
                    /* on transforme le ast du js en rev */
                    let obj1=this.#objet_conversion_ast_js_vers_rev.traite_ast( obj0.body , tableau_des_commentaires_js , {} );
                    if(obj1.__xst === __xsu){
                        /* afr vérifier que les champs utilisés appartiennent bien à la table ( par.xxxx ) */
                        obj[this.#liste_des_meta_table[i].nom_du_meta_table]=obj1.__xva.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' );
                    }
                }else{
                    obj[this.#liste_des_meta_table[i].nom_du_meta_table]='';
                }
            }else if(this.#liste_des_meta_table[i].nom_du_meta_table === 'fonctions_coherence_sql1'){
                let source_sql=document.getElementById( 'vv_' + this.#liste_des_meta_table[i].nom_du_meta_table ).value;
                if(source_sql.trim() !== ''){
                    /* debugger /_* parser le sql *_/ */
                    let temp_sql='CREATE TABLE table_ma_table_temporaire_pour_validation( a integer , CHECK(' + source_sql + ') )';
                    temp_sql=temp_sql.replace( /\:/g , '___deux___points___' );
                    try{
                        let options_pour_le_parseur={
                            "dialect" : "sqlite" ,
                            "includeSpaces" : /* These are optional: */true ,
                            "includeNewlines" : /* Adds spaces/tabs */true ,
                            "includeComments" : /* Adds newlines */true ,
                            "includeRange" : /* Adds comments */true ,
                             /* Adds source code location data */
                            };
                        let ast_de_sql=window.sql_parser_cst2.parse( temp_sql , options_pour_le_parseur );
                        let obj1=this.#parseur_mysql.traite_ast_de_sql_parseur_cst( ast_de_sql , {} );
                        if(obj1.__xst === __xsu){
                            let obj0=this.__ig1.__rev1.t2m( obj1.__xva );
                            if(obj0.__xst === __xsu){
                                let mat1=obj0.__xva;
                                let l02=mat1.length;
                                for( let i=1 ; i < l02 ; i=mat1[i][12] ){
                                    if(mat1[i][1] === 'créer_table' && mat1[i][2] === 'f'){
                                        for( let j=i + 1 ; j < l02 ; j=mat1[j][12] ){
                                            if(mat1[j][1] === 'champs' && mat1[j][2] === 'f'){
                                                for( let k=j + 1 ; k < l02 ; k=mat1[k][12] ){
                                                    if(mat1[k][1] === 'verifier_contrainte' && mat1[k][2] === 'f'){
                                                        let obj2=this.__ig1.__rev1.m2t( mat1 , k );
                                                        if(obj2.__xst === __xsu){
                                                            source_sql=obj2.__xva;
                                                        }else{
                                                            return({"__xst" : __xer ,"__xme" : 'sous matrice en texte'});
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                            obj[this.#liste_des_meta_table[i].nom_du_meta_table]=source_sql;
                        }else{
                            return({"__xst" : __xer ,"__xme" : 'conversion ast vers sql'});
                        }
                    }catch(err_sql){
                        return({"__xst" : __xer ,"__xme" : 'conversion sql vers ast ' + err_sql.message});
                    }
                }else{
                    obj[this.#liste_des_meta_table[i].nom_du_meta_table]='';
                }
            }else{
                obj[this.#liste_des_meta_table[i].nom_du_meta_table]=document.getElementById( 'vv_' + this.#liste_des_meta_table[i].nom_du_meta_table ).value.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' );
            }
        }
        let nouveau_meta=this.#corrige_meta_table( document.getElementById( id_svg_rectangle_de_la_table ).getAttribute( 'meta_rev_de_la_table' ) , obj , nom_de_la_table );
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[id_svg_rectangle_de_la_table].proprietes.meta_rev_de_la_table=nouveau_meta.texte;
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
      le nom_de_table_alternatif est utilisé pour des tables temporaires
    */
    #creer_definition_table_en_rev( element_svg_rectangle_de_table , nom_de_table_alternatif=null , liste_des_ids_des_rectangles_des_champs_nouveau=null ){
        var nom_de_la_table='';
        if(nom_de_table_alternatif !== null){
            nom_de_la_table=nom_de_table_alternatif;
        }else{
            nom_de_la_table=element_svg_rectangle_de_table.getAttribute( 'nom_de_la_table' );
        }
        let id_svg_conteneur_table=element_svg_rectangle_de_table.getAttribute( 'id_svg_conteneur_table' );
        let decallage_x=parseInt( document.getElementById( id_svg_conteneur_table ).getAttribute( 'decallage_x' ) , 0 );
        let decallage_y=parseInt( document.getElementById( id_svg_conteneur_table ).getAttribute( 'decallage_y' ) , 0 );
        let modification_meta={"decallage_x" : decallage_x ,"decallage_y" : decallage_y};
        let nouveau_meta=this.#corrige_meta_table( element_svg_rectangle_de_table.getAttribute( 'meta_rev_de_la_table' ) , modification_meta , nom_de_la_table );
        var definition_de_table='';
        var liste_des_ids_des_rectangles_des_champs=[];
        if(liste_des_ids_des_rectangles_des_champs_nouveau === null){
            var lst2=element_svg_rectangle_de_table.parentNode.getElementsByTagName( 'rect' );
            var j=0;
            for( j=0 ; j < lst2.length ; j++ ){
                if(lst2[j].getAttribute( 'type_element' ) && lst2[j].getAttribute( 'type_element' ) === 'rectangle_de_champ'){
                    liste_des_ids_des_rectangles_des_champs.push( lst2[j].id );
                }
            }
        }else{
            liste_des_ids_des_rectangles_des_champs=liste_des_ids_des_rectangles_des_champs_nouveau;
        }
        /*
          definition_de_table+='\n#(=================================================================)';
        */
        definition_de_table+='\ncréer_table(';
        definition_de_table+='\n nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        definition_de_table+=nouveau_meta.texte;
        if(liste_des_ids_des_rectangles_des_champs.length > 0){
            /* '\nmeta(' + le_meta + '\n),'; */
            definition_de_table+='\n champs(';
            for( j=0 ; j < liste_des_ids_des_rectangles_des_champs.length ; j++ ){
                let tt=this.creer_definition_de_champ_a_partir_de_svg_rectangle( liste_des_ids_des_rectangles_des_champs[j] );
                definition_de_table+='\n' + tt;
            }
            /* ajouter check */
            if(nouveau_meta.fonctions_coherence_sql1 !== ''){
                definition_de_table+='verifier_contrainte(' + nouveau_meta.fonctions_coherence_sql1.trim().replace( /¶CRLF¶/g , '\r\n' ).replace( /¶LF¶/g , '\n' ).replace( /¶CR¶/g , '\r' ) + ')';
            }
            definition_de_table+='\n ),';
        }
        definition_de_table+='\n)';
        return definition_de_table;
    }
    /*
      =============================================================================================================
    */
    creer_definition_de_champ_a_partir_de_svg_rectangle( id_svg_rectangle_de_champ ){
        let tt='';
        let elem=document.getElementById( id_svg_rectangle_de_champ );
        let nom_du_champ=elem.getAttribute( 'nom_du_champ' );
        /*#
          if(nom_du_champ === 'fld_nom_modele'){
              debugger;
          }
        */
        tt+='champ(';
        tt+='    nom_du_champ(\'' + nom_du_champ + '\'),\r\n';
        tt+='    espece_du_champ(' + elem.getAttribute( 'espece_du_champ' ).toUpperCase() + '),\r\n';
        if(elem.getAttribute( 'longueur_du_champ' ) !== ''){
            tt+='    longueur_du_champ(' + elem.getAttribute( 'longueur_du_champ' ) + '),\r\n';
        }
        if(elem.getAttribute( 'primary_key' ) === '1'){
            tt+='    primary_key(' + elem.getAttribute( 'primary_key' ) + '),\r\n';
        }
        if(elem.getAttribute( 'non_nulle' ) === '1'){
            tt+='    non_nulle(' + elem.getAttribute( 'non_nulle' ) + '),\r\n';
        }
        if(elem.getAttribute( 'auto_increment' ) === '1'){
            tt+='    auto_increment(' + elem.getAttribute( 'auto_increment' ) + '),';
        }
        if(elem.getAttribute( 'references' ) !== ''){
            tt+='    references(' + elem.getAttribute( 'references' ) + '),';
        }
        if(elem.getAttribute( 'a_une_valeur_par_defaut' ) !== ''){
            if(elem.getAttribute( 'a_une_valeur_par_defaut' ) === '1'){
                tt+='    a_une_valeur_par_defaut(' + elem.getAttribute( 'a_une_valeur_par_defaut' ) + '),';
                if(elem.getAttribute( 'la_valeur_par_defaut_est_caractere' ) !== ''){
                    tt+='    la_valeur_par_defaut_est_caractere(' + elem.getAttribute( 'la_valeur_par_defaut_est_caractere' ) + '),';
                }
                if(elem.getAttribute( 'valeur_par_defaut' ) !== ''){
                    if(elem.getAttribute( 'la_valeur_par_defaut_est_caractere' ) === '1'){
                        tt+='    valeur_par_defaut(\'' + elem.getAttribute( 'valeur_par_defaut' ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
                    }else{
                        tt+='    valeur_par_defaut(' + elem.getAttribute( 'valeur_par_defaut' ) + '),';
                    }
                }else{
                    if(elem.getAttribute( 'la_valeur_par_defaut_est_caractere' ) === '1'){
                        tt+='    valeur_par_defaut(\'\'),';
                    }
                }
            }
        }
        tt+=elem.getAttribute( 'donnees_rev_du_champ' );
        tt+=')';
        return tt;
    }
    /*
      =============================================================================================================
    */
    #creer_definition_index_en_rev( element_svg_rectangle_de_l_index ){
        let definition_de_l_index='';
        definition_de_l_index+='\n#(=================================================================)';
        definition_de_l_index+='\najouter_index(';
        definition_de_l_index+='\n #(),';
        /*  */
        let nom_de_la_table_pour_l_index=element_svg_rectangle_de_l_index.getAttribute( 'nom_de_la_table_pour_l_index' );
        definition_de_l_index+='\n nom_de_la_table_pour_l_index(\'' + nom_de_la_table_pour_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        /*  */
        let nom_de_l_index=element_svg_rectangle_de_l_index.getAttribute( 'nom_de_l_index' );
        definition_de_l_index+='\n nom_de_l_index(\'' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        /*  */
        let meta=element_svg_rectangle_de_l_index.getAttribute( 'donnees_rev_de_l_index' );
        definition_de_l_index+='\n ' + meta + '';
        /*  */
        let champs=element_svg_rectangle_de_l_index.getAttribute( 'champs' );
        definition_de_l_index+='\n champs(' + champs + '),';
        /*  */
        let unique=element_svg_rectangle_de_l_index.getAttribute( 'unique' );
        if(unique === '1'){
            definition_de_l_index+='\n unique(),';
        }
        /*  */
        definition_de_l_index+=')';
        /* debugger */
        return({"__xst" : __xsu ,"__xva" : definition_de_l_index});
    }
    /*
      =============================================================================================================
    */
    ajouter_indicateur_pour_correction_index( mat , d ){
        let nom_de_la_table='';
        let k0='';
        let nom_du_champ_cle='';
        let nom_du_champ_a_modifier='';
        for( let i=d ; i < mat.length ; i++ ){
            if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'k0' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                k0=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ_a_modifier' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ_a_modifier=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ_cle' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ_cle=mat[i + 1][1];
            }
        }
        if(nom_du_champ_cle !== '' && nom_du_champ_a_modifier !== '' && nom_de_la_table !== '' && k0 !== ''){
            let source_sql='UPDATE ' + nom_de_la_table + ' SET ' + nom_du_champ_a_modifier + ' = CONCAT( ' + nom_du_champ_a_modifier + ' , \'[1]\' ) WHERE ' + nom_du_champ_cle + ' = ' + k0 + ' ;';
            this.__ig1.ma_trace1( 'source_sql=' + source_sql );
            let obj={
                "__xac" : /* 1955 */'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + this.#id_bdd_de_la_base_en_cours + ')))))' ,
                "__xva" : {
                     /*  */
                    "source_sql" : source_sql ,
                    "operation_table" : 'ajouter_indicateur_pour_correction_index'
                }
            };
            this.__ig1.envoyer_un_colis_au_worker( obj );
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    affiche_resultat_analyse_index( le_colis1 ){
        let t='<h1>résultat de l\'analyse d\'index</h1>';
        let lmds=le_colis1.__xva;
        console.log( lmds );
        if(lmds.donnees0.length === 0){
            t='Aucun doublon';
            this.__ig1.affiche_sous_fenetre1( t );
            return({"__xst" : __xsu});
        }
        t+='<table border="1">';
        /*
        */
        t+='<tr>';
        t+='<th colspan="2">';
        t+='' + lmds.primary_key;
        t+='</th>';
        for( let i=0 ; i < lmds.liste_des_champs.length ; i++ ){
            t+='<th colspan="2">';
            t+='' + lmds.liste_des_champs[i];
            t+='</th>';
        }
        t+='</tr>';
        /*
          
        */
        let k='';
        t+='</tr>';
        for( let i=0 ; i < lmds.donnees0.length ; i++ ){
            let k0=0;
            t+='<tr>';
            /*
              
            */
            k='T0_' + lmds.primary_key;
            t+='<th>';
            t+=lmds.donnees0[i][k];
            k0=lmds.donnees0[i][k];
            t+='</th>';
            k='T1_' + lmds.primary_key;
            t+='<th>';
            t+=lmds.donnees0[i][k];
            t+='</th>';
            for( let j=0 ; j < lmds.liste_des_champs.length ; j++ ){
                k='T0_' + lmds.liste_des_champs[j];
                t+='<td>';
                t+=lmds.donnees0[i][k];
                if(lmds.liste_des_champs_avec_type[lmds.liste_des_champs[j]].espece_du_champ.toLowerCase().indexOf( 'char' ) >= 0){
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(ajouter_indicateur_pour_correction_index(';
                    cmd+=' k0(' + k0 + '),';
                    cmd+=' nom_du_champ_cle(\'' + lmds.primary_key + '\'),';
                    cmd+=' nom_du_champ_a_modifier(\'' + lmds.liste_des_champs[j] + '\'),';
                    cmd+=' nom_de_la_table(\'' + lmds.nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
                    cmd+=')))';
                    t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" >ajouter indicateur [1]</button>';
                }
                t+='</td>';
                k='T1_' + lmds.liste_des_champs[j];
                t+='<td>';
                t+=lmds.donnees0[i][k];
                t+='</td>';
            }
            /*
              
            */
            t+='</tr>';
        }
        t+='</table>';
        this.__ig1.affiche_sous_fenetre1( t );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    operation_table_dans_base( mat , d , le_colis1 ){
        if(le_colis1
               && le_colis1.__xva.hasOwnProperty( 'operation_table' )
               && le_colis1.__xva.operation_table === 'analyser_l_index'
        ){
            this.__ig1.fermer_la_sous_fenetre();
            this.affiche_resultat_analyse_index( le_colis1 );
            return({"__xst" : __xsu});
        }
        if(le_colis1.__xst === __xsu){
            this.__ig1.fermer_la_sous_fenetre();
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_la_table_en_base_de_modale( mat , d ){
        let id_svg_rectangle_de_la_table=0;
        let nom_de_la_table='';
        for( let i=d ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var source_sql='DROP table ' + nom_de_la_table;
        let id_bdd_de_la_base=parseInt( document.getElementById( id_svg_rectangle_de_la_table ).parentNode.getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 );
        let obj={
             /*  */
            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + id_bdd_de_la_base + ')))))' ,
            "__xva" : {
                 /*  */
                "source_sql" : source_sql ,
                "operation_table" : 'supprimer_une_table'
            }
        };
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajouter_la_table_en_base_de_modale( mat , d ){
        let id_svg_rectangle_de_la_table=0;
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_rectangle_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_rectangle_de_la_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        var t=this.#creer_definition_table_en_rev( document.getElementById( id_svg_rectangle_de_la_table ) , null , null );
        var obj1=this.__ig1.__rev1.rev_tm( t );
        if(obj1.__xst === __xsu){
            let obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                let id_bdd_de_la_base=parseInt( document.getElementById( id_svg_rectangle_de_la_table ).parentNode.getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 );
                if(id_bdd_de_la_base > 0){
                    let obj={
                         /*  */
                        "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(operation_table_dans_base(id_bdd_de_la_base(' + id_bdd_de_la_base + ')))))' ,
                        "__xva" : {
                             /*  */
                            "operation_table" : 'creer_une_table' ,
                            "source_sql" : obj2.__xva
                        }
                    };
                    this.__ig1.envoyer_un_colis_au_worker( obj );
                }else{
                    debugger;
                }
            }else{
                debugger;
            }
        }else{
            debugger;
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    supprimer_la_table_de_modale( mat , d ){
        if(!confirm( 'certain ?' )){
            return({"__xst" : __xsu});
        }
        let id_svg_conteneur_table='';
        let nom_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_svg_conteneur_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_svg_conteneur_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }
        }
        id_svg_conteneur_table=parseInt( id_svg_conteneur_table , 10 );
        /*
          
          suppression des références éventuelles sur cette table
          on recherche toutes les références à cette table
        */
        var liste_des_id_svg_champs=[];
        var i={};
        for(i in this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg){
            if(this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i] !== null
                   && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes
                   && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.donnees_rev_du_champ
                   && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.donnees_rev_du_champ.indexOf( 'references' ) >= 0
            ){
                /*
                  
                  On repère tous les champs qui font référence à cette table         
                */
                var obj=this.__ig1.__rev1.rev_tm( this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.donnees_rev_du_champ );
                if(obj.__xst === __xsu){
                    var j=0;
                    for( j=0 ; j < obj.__xva.length ; j++ ){
                        if(obj.__xva[j][7] === 0 && obj.__xva[j][1] === 'references' && obj.__xva[j][2] === 'f'){
                            if(obj.__xva[j + 1][1] === nom_de_la_table){
                                var id_svg_champ_a_supprimer=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].id_parent;
                                /* on stock l'id du champ et on supprime le champ de l'arbre */
                                liste_des_id_svg_champs.push( id_svg_champ_a_supprimer );
                                this.#supprimer_recursivement_les_elements_de_l_arbre( this.#id_bdd_de_la_base_en_cours , id_svg_champ_a_supprimer );
                            }
                        }
                    }
                }else{
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
            }
        }
        var i=0;
        for( i=0 ; i < liste_des_id_svg_champs.length ; i++ ){
            var j={};
            for(j in this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg){
                if(this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[j] !== null
                       && this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[j].type === 'path'
                       && (this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[j].proprietes.id_svg_enfant_champ === liste_des_id_svg_champs[i]
                           || this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[j].proprietes.id_svg_parent_champ === liste_des_id_svg_champs[i])
                ){
                    this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[j]=null;
                }
            }
        }
        /*
          
          on supprime la table
        */
        this.#supprimer_recursivement_les_elements_de_l_arbre( this.#id_bdd_de_la_base_en_cours , id_svg_conteneur_table );
        /*
          
          il faut supprimer les liens de svg_tableaux_des_references_amont_aval
        */
        var i=0;
        for( i=0 ; i < liste_des_id_svg_champs.length ; i++ ){
            var j={};
            for(j in this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours]){
                if(this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j] !== null
                       && liste_des_id_svg_champs[i] === this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j].id_svg_enfant_champ
                ){
                    this.#svg_tableaux_des_references_amont_aval[this.#id_bdd_de_la_base_en_cours][j]=null;
                }
            }
        }
        this.__ig1.fermer_la_sous_fenetre();
        this.#dessiner_le_svg();
        /* this.#svg_ajuster_la_largeur_de_la_base( this.#id_svg_de_la_base_en_cours ); */
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #souris_ou_doigt_bouge( e ){
        this.#souris_init_objet.x_final=e[this.#propriete_pour_deplacement_x];
        this.#souris_init_objet.y_final=e[this.#propriete_pour_deplacement_y];
        if(this.#souris_element_a_deplacer === 'svg'){
            var calculx=(this.#souris_init_objet.x - e[this.#propriete_pour_deplacement_x]) * this.#_dssvg.zoom1 + this.#souris_init_objet.param_bouge.x;
            var calculy=(this.#souris_init_objet.y - e[this.#propriete_pour_deplacement_y]) * this.#_dssvg.zoom1 + this.#souris_init_objet.param_bouge.y;
            this.#souris_init_objet.elem_bouge.setAttribute( 'viewBox' , calculx + ',' + calculy + ',' + this.#souris_init_objet.elem_bouge.viewBox.baseVal.width + ',' + this.#souris_init_objet.elem_bouge.viewBox.baseVal.height );
            return;
        }else if(this.#souris_element_a_deplacer === 'base'){
            var calculx=(e[this.#propriete_pour_deplacement_x] - this.#souris_init_objet.x) * this.#_dssvg.zoom1 + this.#souris_init_objet.param_bouge.x;
            var calculy=(e[this.#propriete_pour_deplacement_y] - this.#souris_init_objet.y) * this.#_dssvg.zoom1 + this.#souris_init_objet.param_bouge.y;
            calculx=parseInt( calculx , 10 );
            calculy=parseInt( calculy , 10 );
            if(this.#taille_bordure% 2 !== 0){
                calculx+=0.5;
                calculy+=0.5;
            }
            this.#souris_init_objet.elem_bouge.setAttribute( 'transform' , 'translate(' + calculx + ',' + calculy + ')' );
            this.#souris_init_objet.elem_bouge.setAttribute( 'decallage_x' , calculx );
            this.#souris_init_objet.elem_bouge.setAttribute( 'decallage_y' , calculy );
            /* mise à jour de l'arbre */
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[this.#souris_init_objet.id_svg_conteneur_base].proprietes.transform='translate(' + calculx + ',' + calculy + ')';
            return;
        }else if(this.#souris_element_a_deplacer === 'table'){
            this.#svg_souris_delta_x=(e[this.#propriete_pour_deplacement_x] - this.#souris_init_objet.x) * this.#_dssvg.zoom1;
            this.#svg_souris_delta_y=(e[this.#propriete_pour_deplacement_y] - this.#souris_init_objet.y) * this.#_dssvg.zoom1;
            var calculx=parseInt( this.#svg_souris_delta_x + this.#souris_init_objet.param_bouge.x , 10 );
            var calculy=parseInt( this.#svg_souris_delta_y + this.#souris_init_objet.param_bouge.y , 10 );
            this.#souris_init_objet.elem_bouge.setAttribute( 'transform' , 'translate(' + calculx + ',' + calculy + ')' );
            this.#souris_init_objet.elem_bouge.setAttribute( 'decallage_x' , calculx );
            this.#souris_init_objet.elem_bouge.setAttribute( 'decallage_y' , calculy );
            /* mise à jour de l'arbre */
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[this.#souris_init_objet.id_svg_conteneur_table].proprietes.decallage_x=calculx;
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[this.#souris_init_objet.id_svg_conteneur_table].proprietes.decallage_y=calculy;
            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[this.#souris_init_objet.id_svg_conteneur_table].proprietes.transform='translate(' + calculx + ',' + calculy + ')';
            /*
              
              déplacement des liens de la table en cours de mouvement 
            */
            if(this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours]){
                var i=0;
                for( i=0 ; i < this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours].length ; i++ ){
                    var elem=this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours][i];
                    if(elem){
                        var ref_elem=document.getElementById( elem.id_du_path + 1 );
                        if(elem.id_svg_enfant_table === this.#souris_init_objet.id_svg_conteneur_table
                               && elem.id_svg_parent_table === this.#souris_init_objet.id_svg_conteneur_table
                        ){
                            /*
                              lien sur moi même
                            */
                            var nouveau_chemin='M ' + (elem.p1[0] + this.#svg_souris_delta_x) + ' ' + (elem.p1[1] + this.#svg_souris_delta_y);
                            if(elem.refe_enfant_droite === 1){
                                nouveau_chemin+=' C ' + (elem.p1[0] + this.#svg_souris_delta_x + 30) + ' ' + (elem.p1[1] + this.#svg_souris_delta_y);
                            }else{
                                nouveau_chemin+=' C ' + ((elem.p1[0] + this.#svg_souris_delta_x) - 30) + ' ' + (elem.p1[1] + this.#svg_souris_delta_y);
                            }
                            if(elem.refe_parent_gauche === 1){
                                nouveau_chemin+=' ' + ((elem.p2[0] + this.#svg_souris_delta_x) - 30) + ' ' + (elem.p2[1] + this.#svg_souris_delta_y);
                            }else{
                                nouveau_chemin+=' ' + (elem.p2[0] + this.#svg_souris_delta_x + 30) + ' ' + (elem.p2[1] + this.#svg_souris_delta_y);
                            }
                            nouveau_chemin+=' ' + (elem.p2[0] + this.#svg_souris_delta_x) + ' ' + (elem.p2[1] + this.#svg_souris_delta_y);
                            ref_elem.setAttribute( 'd' , nouveau_chemin );
                        }else{
                            if(elem.id_svg_enfant_table === this.#souris_init_objet.id_svg_conteneur_table){
                                var nouveau_chemin='M ' + (elem.p1[0] + this.#svg_souris_delta_x) + ' ' + (elem.p1[1] + this.#svg_souris_delta_y);
                                if(elem.refe_enfant_droite === 1){
                                    nouveau_chemin+=' C ' + (elem.p1[0] + this.#svg_souris_delta_x + 30) + ' ' + (elem.p1[1] + this.#svg_souris_delta_y);
                                }else{
                                    nouveau_chemin+=' C ' + ((elem.p1[0] + this.#svg_souris_delta_x) - 30) + ' ' + (elem.p1[1] + this.#svg_souris_delta_y);
                                }
                                if(elem.refe_parent_gauche === 1){
                                    nouveau_chemin+=' ' + (elem.p2[0] - 30) + ' ' + elem.p2[1];
                                }else{
                                    nouveau_chemin+=' ' + (elem.p2[0] + 30) + ' ' + elem.p2[1];
                                }
                                nouveau_chemin+=' ' + elem.p2[0] + ' ' + elem.p2[1];
                                ref_elem.setAttribute( 'd' , nouveau_chemin );
                            }else if(elem.id_svg_parent_table === this.#souris_init_objet.id_svg_conteneur_table){
                                var nouveau_chemin='M ' + elem.p1[0] + ' ' + elem.p1[1];
                                if(elem.refe_enfant_droite === 1){
                                    nouveau_chemin+=' C ' + (elem.p1[0] + 30) + ' ' + elem.p1[1];
                                }else{
                                    nouveau_chemin+=' C ' + (elem.p1[0] - 30) + ' ' + elem.p1[1];
                                }
                                if(elem.refe_parent_gauche === 1){
                                    nouveau_chemin+=' ' + ((elem.p2[0] + this.#svg_souris_delta_x) - 30) + ' ' + (elem.p2[1] + this.#svg_souris_delta_y);
                                }else{
                                    nouveau_chemin+=' ' + (elem.p2[0] + this.#svg_souris_delta_x + 30) + ' ' + (elem.p2[1] + this.#svg_souris_delta_y);
                                }
                                nouveau_chemin+=' ' + (elem.p2[0] + this.#svg_souris_delta_x) + ' ' + (elem.p2[1] + this.#svg_souris_delta_y);
                                ref_elem.setAttribute( 'd' , nouveau_chemin );
                            }
                        }
                    }
                }
            }
            return;
        }
    }
    /*
      
      =============================================================================================================
      function maj_meta
    */
    #maj_meta( type_element , id_bdd , id_svg_element , nom_propriete ){
        if(type_element === 'base'){
            var id_svg_rectangle=id_svg_element + 1;
            var texte_rev=document.getElementById( id_svg_rectangle ).getAttribute( nom_propriete );
            var obj1=this.__ig1.__rev1.rev_tm( texte_rev );
            var nouveau_rev='';
            if(obj1.__xst === __xsu){
                var i=0;
                for( i=0 ; i < obj1.__xva.length ; i++ ){
                    if(obj1.__xva[i][3] === 1 && obj1.__xva[i][1] === 'transform_base_sur_svg'){
                        var tab=this.__ig1.__rev1.supprimer_un_element_de_la_matrice( obj1.__xva , i - 1 , 0 );
                        var obj2=this.__ig1.__rev1.matrice_vers_source_rev1( tab , 0 , false , 1 );
                        if(obj2.__xst === __xsu){
                            if(obj2.__xva !== ''){
                                obj2.__xva+=',';
                            }
                            obj2.__xva+='(transform_base_sur_svg , transform(translate(' + document.getElementById( id_svg_element ).getAttribute( 'decallage_x' ) + ',' + document.getElementById( id_svg_element ).getAttribute( 'decallage_y' ) + ')) )';
                            document.getElementById( id_svg_rectangle ).setAttribute( nom_propriete , obj2.__xva );
                        }else{
                            debugger;
                        }
                    }
                }
            }else{
                debugger;
            }
        }else if(type_element === 'table'){
            var id_svg_rectangle=id_svg_element + 1;
            var texte_rev=document.getElementById( id_svg_rectangle ).getAttribute( nom_propriete );
            var obj1=this.__ig1.__rev1.rev_tm( texte_rev );
            var nouveau_rev='';
            if(obj1.__xst === __xsu){
                var i=0;
                for( i=0 ; i < obj1.__xva.length ; i++ ){
                    if(obj1.__xva[i][3] === 1 && obj1.__xva[i][1] === 'transform_table_sur_svg'){
                        var tab=this.__ig1.__rev1.supprimer_un_element_de_la_matrice( obj1.__xva , i - 1 , 0 );
                        var obj2=this.__ig1.__rev1.matrice_vers_source_rev1( tab , 0 , false , 1 );
                        if(obj2.__xst === __xsu){
                            if(obj2.__xva !== ''){
                                obj2.__xva+=',';
                            }
                            obj2.__xva+='(transform_table_sur_svg , transform(translate(' + document.getElementById( id_svg_element ).getAttribute( 'decallage_x' ) + ',' + document.getElementById( id_svg_element ).getAttribute( 'decallage_y' ) + ')) )';
                            document.getElementById( id_svg_rectangle ).setAttribute( nom_propriete , obj2.__xva );
                        }else{
                            debugger;
                        }
                    }
                }
            }else{
                debugger;
            }
        }
    }
    /*
      =============================================================================================================
      many thanks to https://bobbyhadz.com/blog/javascript-remove-event-listener-not-working
      =============================================================================================================
    */
    #souris_haut_listener=this.#souris_haut.bind( this );
    #souris_bouge_listener=this.#souris_bouge.bind( this );
    #souris_bas_listener=this.#souris_bas.bind( this );
    #doigt_haut_listener=this.#doigt_haut.bind( this );
    #doigt_bouge_listener=this.#doigt_bouge.bind( this );
    #doigt_bas_listener=this.#doigt_bas.bind( this );
    /*
      =============================================================================================================
    */
    #doigt_bouge( e ){
        /* console.log( '#doigt_bouge' , e ); */
        e.stopPropagation();
        this.#souris_ou_doigt_bouge( e.touches[0] );
    }
    /*
      =============================================================================================================
    */
    #souris_bouge( e ){
        /* console.log( '#souris_bouge' , e ); */
        e.stopPropagation();
        this.#souris_ou_doigt_bouge( e );
    }
    /*
      =============================================================================================================
    */
    #doigt_haut( e ){
        /* console.log( '#doigt_haut' , e ); */
        e.stopPropagation();
        window.removeEventListener( 'touchend' , this.#doigt_haut_listener , false );
        window.removeEventListener( 'touchmove' , this.#doigt_bouge_listener , false );
        document.body.style.position='';
        document.body.style.marginLeft='';
        document.getElementById( 'vv_contenu_principal' ).style.width='';
        this.#souris_ou_doigt_haut( e.changedTouches[0] );
    }
    /*
      =============================================================================================================
    */
    #doigt_bas( e ){
        /* console.log( '#doigt_bas' , e ); */
        e.stopPropagation();
        window.addEventListener( 'touchend' , this.#doigt_haut_listener , false );
        window.addEventListener( 'touchmove' , this.#doigt_bouge_listener , false );
        let fait_iech_zipad=document.body.getBoundingClientRect();
        if(window.screen.width < fait_iech_zipad.width){
            document.body.style.position='fixed';
        }else{
            document.body.style.position='fixed';
            document.body.style.marginLeft=fait_iech_zipad.left + 'px';
            document.getElementById( 'vv_contenu_principal' ).style.width=fait_iech_zipad.width + 'px';
        }
        document.body.style.position='fixed';
        this.#souris_ou_doigt_bas( e.touches[0] );
    }
    /*
      =============================================================================================================
    */
    #souris_haut( e ){
        /* console.log( '#souris_haut' , e ); */
        e.stopPropagation();
        window.removeEventListener( 'mouseup' , this.#souris_haut_listener , false );
        window.removeEventListener( 'mousemove' , this.#souris_bouge_listener , false );
        e.stopPropagation();
        this.#souris_ou_doigt_haut( e );
    }
    /*
      =============================================================================================================
    */
    #souris_bas( e ){
        /* console.log( '#souris_bas' , e ); */
        e.stopPropagation();
        window.addEventListener( 'mouseup' , this.#souris_haut_listener , false );
        window.addEventListener( 'mousemove' , this.#souris_bouge_listener , false );
        this.#souris_ou_doigt_bas( e );
    }
    /*
      =============================================================================================================
    */
    #souris_ou_doigt_haut( e ){
        /* console.log(e.target); */
        if(e.target.getAttribute( 'type_element' ) === null){
            return;
        }
        var ecart_de_temps=new Date( Date.now() ).getTime() - this.#debut_de_click;
        if(this.#souris_element_a_deplacer === 'base'){
            if(ecart_de_temps > 200){
                if(ecart_de_temps < 1500
                       && this.#souris_init_objet.x_final === this.#souris_init_objet.x
                       && this.#souris_init_objet.y_final === this.#souris_init_objet.y
                ){
                }else{
                    var id_svg_rectangle=this.#id_svg_de_la_base_en_cours + 1;
                    let texte_rev=document.getElementById( id_svg_rectangle ).getAttribute( 'donnees_rev_meta_de_la_base' );
                    let nouveau_meta=this.#corrige_meta_base( texte_rev , {
                        "decallage_x" : document.getElementById( this.#id_svg_de_la_base_en_cours ).getAttribute( 'decallage_x' ) ,
                        "decallage_y" : document.getElementById( this.#id_svg_de_la_base_en_cours ).getAttribute( 'decallage_y' )
                    } );
                    document.getElementById( id_svg_rectangle ).setAttribute( 'donnees_rev_meta_de_la_base' , nouveau_meta.texte );
                }
            }
        }else if(this.#souris_element_a_deplacer === 'table'){
            /* si on a bougé une table, il faut remettre les positions des liens dans les svg_tableaux_des_references_amont_aval */
            if(this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours]
                   && this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours].length > 0
            ){
                var i=0;
                for( i=0 ; i < this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours].length ; i++ ){
                    var elem=this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours][i];
                    if(elem){
                        var ref_elem=document.getElementById( elem.id_du_path + 1 );
                        if(elem.id_svg_enfant_table === this.#souris_init_objet.id_svg_conteneur_table){
                            var tab=ref_elem.getAttribute( 'd' ).split( ' ' );
                            this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours][i].p1=[parseInt( tab[1] , 10 ),parseInt( tab[2] , 10 )];
                        }
                        if(elem.id_svg_parent_table === this.#souris_init_objet.id_svg_conteneur_table){
                            var tab=ref_elem.getAttribute( 'd' ).split( ' ' );
                            this.#svg_tableaux_des_references_amont_aval[this.#souris_init_objet.id_bdd_de_la_base_en_cours][i].p2=[parseInt( tab[8] , 10 ),parseInt( tab[9] , 10 )];
                        }
                    }
                }
            }
            this.#svg_ajuster_la_largeur_de_la_base( this.#souris_init_objet.id_svg_de_la_base_en_cours );
            var id_svg_rectangle=this.#souris_init_objet.id_svg_conteneur_table + 1;
            let texte_rev=document.getElementById( id_svg_rectangle ).getAttribute( 'meta_rev_de_la_table' );
            let nouveau_meta=this.#corrige_meta_table( texte_rev , {
                "decallage_x" : document.getElementById( this.#souris_init_objet.id_svg_conteneur_table ).getAttribute( 'decallage_x' ) ,
                "decallage_y" : document.getElementById( this.#souris_init_objet.id_svg_conteneur_table ).getAttribute( 'decallage_y' )
            } );
            document.getElementById( id_svg_rectangle ).setAttribute( 'meta_rev_de_la_table' , nouveau_meta.texte );
        }
        /*
          maj de this.#id_bdd_de_la_base_en_cours avec id_bdd_de_la_base_en_cours de g
        */
        var element=e.target;
        var nom_tag=element.nodeName.toLowerCase();
        var parent=null;
        if(nom_tag !== 'html'){
            parent=element;
            while(nom_tag !== 'html'){
                if(nom_tag === 'g'){
                    if(element.getAttribute( 'id_bdd_de_la_base_en_cours' )){
                        this.#id_bdd_de_la_base_en_cours=parseInt( element.getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 );
                        document.getElementById( 'vv_bouton_reecrire_general' ).style.visibility='visible';
                        document.getElementById( 'vv_bouton_reecrire_general' ).innerHTML='réécrire ' + this.#id_bdd_de_la_base_en_cours;
                        document.getElementById( 'vv_bouton_sauver_general' ).style.visibility='visible';
                        document.getElementById( 'vv_bouton_sauver_general' ).innerHTML='sauver ' + this.#id_bdd_de_la_base_en_cours;
                        document.getElementById( 'vv_bouton_editer_general' ).style.visibility='visible';
                        document.getElementById( 'vv_bouton_editer_general' ).innerHTML='editer ' + this.#id_bdd_de_la_base_en_cours;
                        document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).style.visibility='visible';
                        document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).innerHTML='masquer grandeur ' + this.#id_bdd_de_la_base_en_cours;
                        let aa=element.querySelectorAll( '[type_element="rectangle_de_base"]' );
                        if(aa.length === 1){
                            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[aa[0].id].proprietes.donnees_rev_meta_de_la_base=aa[0].getAttribute( 'donnees_rev_meta_de_la_base' );
                        }
                    }
                }
                element=element.parentNode;
                nom_tag=element.nodeName.toLowerCase();
            }
        }
        this.#souris_element_a_deplacer='';
        this.#souris_init_objet.elem_bouge=null;
        this.#souris_init_objet.param_bouge={};
        this.#div_svg.style.userSelect='';
        if('edition_de_table' === e.target.getAttribute( 'type_element' )){
            var cmd='';
            /* cmd+='m1[n1[' + this.moi + '],f1[modale_gerer_la_table['; */
            cmd+=' id_svg_conteneur_table(' + e.target.getAttribute( 'id_svg_conteneur_table' ) + '),';
            cmd+=' id_bdd_de_la_base_en_cours(' + e.target.getAttribute( 'id_bdd_de_la_base_en_cours' ) + ')';
            /* cmd+=']]]'; */
            let obj1=this.__ig1.__rev1.rev_tm( cmd );
            let ret=this.modale_gerer_la_table( obj1.__xva , 0 );
            if(ret.__xst !== __xsu){
                this.__ig1.affiche_les_messages( ret );
            }
        }else if('selection_du_champ' === e.target.getAttribute( 'type_element' )){
            var cmd='';
            /* cmd+='m1[n1[' + this.moi + '],f1[modale_modifier_le_champ['; */
            cmd+=' id_svg_conteneur_table(' + e.target.getAttribute( 'id_svg_conteneur_table' ) + ')';
            cmd+=' id_svg_champ_en_cours(' + e.target.getAttribute( 'id_svg_champ_en_cours' ) + ')';
            cmd+=' nom_du_champ(\'' + e.target.getAttribute( 'nom_du_champ' ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
            cmd+=' nom_de_la_table(\'' + e.target.getAttribute( 'nom_de_la_table' ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\') ';
            /* cmd+=']]]'; */
            let obj1=this.__ig1.__rev1.rev_tm( cmd );
            this.modale_modifier_le_champ( obj1.__xva , 0 );
        }else if('selection_d_index' === e.target.getAttribute( 'type_element' )){
            var cmd='';
            /* cmd+='m1[n1[' + this.moi + '],f1[modale_modifier_l_index['; */
            cmd+=' id_svg_conteneur_table(' + e.target.getAttribute( 'id_svg_conteneur_table' ) + ')';
            cmd+=' nom_de_l_index(\'' + e.target.getAttribute( 'nom_de_l_index' ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
            cmd+=' id_svg_conteneur_d_index(' + e.target.getAttribute( 'id_svg_conteneur_d_index' ) + ')';
            /* cmd+=']]]"'; */
            let obj1=this.__ig1.__rev1.rev_tm( cmd );
            this.modale_modifier_l_index( obj1.__xva , 0 );
        }else if('edition_de_la_base' === e.target.getAttribute( 'type_element' )){
            /* console.log( 'edition_de_la_base' , e ); *_/ */
            var cmd='';
            cmd+='   id_bdd_de_la_base(' + e.target.getAttribute( 'id_bdd_de_la_base' ) + ')\n';
            let obj1=this.__ig1.__rev1.rev_tm( cmd );
            this.modale_modifier_la_base( obj1.__xva , 0 );
        }else if('sauvegarde_de_la_base' === e.target.getAttribute( 'type_element' )){
            /*
              pour une raison qui m'échappe complètement, sur ipad ou bien en émulation mobile sur chrome,
              quand on appuie sur sauvegarde_de_la_base, deux évènenement sont déclenchés : 
              #doigt_haut puis par un #souris_haut
              ce qui fait qu'on fait deux sauvegardes !!!
              C'est le seul endroit où j'ai trouvé ce cas !
              pour contourner ce problème, j'utilise le ts : this.#date_derniere_sauvegarde
              
            */
            if(performance.now() < this.#date_derniere_sauvegarde + 1000){
                return;
            }
            console.log( 'sauvegarde_de_la_base' , e );
            var cmd='';
            cmd+='   id_bdd_de_la_base(' + e.target.getAttribute( 'id_bdd_de_la_base' ) + ')\n';
            let obj1=this.__ig1.__rev1.rev_tm( cmd );
            this.sauvegarder_la_base( obj1.__xva , 0 );
            this.#date_derniere_sauvegarde=performance.now();
            /* contenu+='<tspan type_element="sauvegarde_de_la_base" id_bdd_de_la_base="' + id_bdd_de_la_base + '"  style="fill:green;cursor:pointer;">sauvegarder</tspan>'; */
        }else if('deplacement_de_table' === e.target.getAttribute( 'type_element' )){
        }else if('rectangle_de_base' === e.target.getAttribute( 'type_element' )){
        }else{
            console.log( e.target.getAttribute( 'type_element' ) );
        }
    }
    /*
      =============================================================================================================
    */
    #souris_ou_doigt_bas( e ){
        /* on remonte la chaine pour voir si on est dans le svg */
        var a=e.target;
        while(a.tagName.toLowerCase() !== 'html'){
            if(a.tagName.toLowerCase() === 'g'
                   && a.getAttribute( 'type_element' )
                   && a.getAttribute( 'type_element' ) === "conteneur_de_base"
            ){
                this.#id_svg_de_la_base_en_cours=parseInt( a.getAttribute( 'id_svg_de_la_base_en_cours' ) , 10 );
                this.#id_bdd_de_la_base_en_cours=parseInt( a.getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 );
                if(isNaN( this.#id_svg_de_la_base_en_cours )){
                    debugger;
                }
                break;
            }
            a=a.parentNode;
        }
        if(e.target.getAttribute( 'type_element' ) === null){
            return;
        }
        this.#souris_init_objet={
            "x" : e[this.#propriete_pour_deplacement_x] ,
            "y" : e[this.#propriete_pour_deplacement_y] ,
            "x_final" : e[this.#propriete_pour_deplacement_x] ,
            "y_final" : e[this.#propriete_pour_deplacement_y]
        };
        this.#souris_element_a_deplacer='';
        this.#debut_de_click=new Date( Date.now() ).getTime();
        var tar=e.target;
        /*
          
          que clique-t-on ?
        */
        if(tar.tagName.toLowerCase() === 'svg'){
            /*
              
              si on bouge toute la zone svg, il faut modifier le viewbox 
            */
            this.#souris_init_objet.elem_bouge=tar;
            this.#souris_init_objet.param_bouge={"x" : tar.viewBox.baseVal.x ,"y" : tar.viewBox.baseVal.y};
            this.#souris_element_a_deplacer='svg';
            this.#div_svg.style.userSelect='none';
        }else{
            /* sinon, on recherche l'élément parent de type g pour modifier le translate si c'est une table ou une base */
            if(tar.getAttribute( 'type_element' )){
                if(tar.getAttribute( 'type_element' ) === 'rectangle_de_base'){
                    var valeur_translate=tar.parentNode.getAttribute( 'transform' ).replace( /translate\(/g , '' ).replace( /\)/g , '' ).split( ',' );
                    this.#souris_init_objet.id_svg_conteneur_base=tar.parentNode.id;
                    this.#souris_init_objet.elem_bouge=tar.parentNode;
                    this.#souris_init_objet.param_bouge={"x" : parseFloat( valeur_translate[0] ) ,"y" : parseFloat( valeur_translate[1] )};
                    this.#souris_element_a_deplacer='base';
                    this.#div_svg.style.userSelect='none';
                }else if(tar.getAttribute( 'type_element' ) === 'rectangle_de_nom_de_table'){
                }else if(tar.getAttribute( 'type_element' ) === 'deplacement_de_table'){
                    var par=document.getElementById( tar.getAttribute( 'id_svg_conteneur_table' ) );
                    var valeur_translate=par.getAttribute( 'transform' ).replace( /translate\(/g , '' ).replace( /\)/g , '' ).split( ',' );
                    this.#souris_init_objet.id_svg_conteneur_table=parseInt( tar.getAttribute( 'id_svg_conteneur_table' ) , 10 );
                    this.#souris_init_objet.elem_bouge=par;
                    this.#souris_init_objet.param_bouge={"x" : parseFloat( valeur_translate[0] ) ,"y" : parseFloat( valeur_translate[1] )};
                    this.#souris_init_objet.id_bdd_de_la_base_en_cours=tar.getAttribute( 'id_bdd_de_la_base_en_cours' );
                    this.#souris_init_objet.id_svg_de_la_base_en_cours=tar.getAttribute( 'id_svg_de_la_base_en_cours' );
                    this.#souris_element_a_deplacer='table';
                    this.#div_svg.style.userSelect='none';
                }
                return;
            }
        }
    }
    /*
      
      =============================================================================================================
      affichage de l'arbre svg en récursif
      le tableau tab contient 
      { "type":"g"    , "id":-1  ,  "id_parent":-2  ,  "proprietes": {...} },
      { "type":"rect" , "id": 0  ,  "id_parent":-1  ,  "proprietes": {...} },
      { "type":"g"    , "id": 3  ,  "id_parent":-1  ,  "proprietes": {...} },
      { "type":"rect" , "id": 4  ,  "id_parent": 3  ,  "proprietes": {...} ,"data-type":"table" }   
      
      
      function recursuf_arbre_svg
    */
    #recursuf_arbre_svg( tab , id_parent , commencer_a , avec_index , element_parent , position ){
        var str='';
        var l01=tab.length;
        var temp='';
        var ne_pas_prendre=false;
        var i=commencer_a;
        for( i=commencer_a ; i < l01 ; i++ ){
            if(tab[i] === null){
                continue;
            }
            if(tab[i].id_parent === id_parent){
                var le_typa=tab[i].type;
                if(le_typa === 'g'){
                    if(avec_index === true){
                        if(tab[i].proprietes.type_element === 'conteneur_d_index'){
                            var g=document.createElementNS( "http://www.w3.org/2000/svg" , "g" );
                            var j={};
                            for(j in tab[i].proprietes){
                                g.setAttribute( j , tab[i].proprietes[j] );
                                /*
                                  
                                  if(j==='nom_de_la_table_pour_l_index' && tab[i].proprietes[j] === 'tbl_y'){
                                  debugger
                                  }
                                */
                            }
                            g.setAttribute( 'transform' , 'translate(' + tab[i].proprietes['decallage_x'] + ',' + position + ')' );
                            g.setAttribute( 'translate_y' , position );
                            element_parent.appendChild( g );
                            this.#recursuf_arbre_svg( tab , i , i + 1 , avec_index , g , position );
                        }
                    }else{
                        ne_pas_prendre=false;
                        temp='<g';
                        var j={};
                        let condition_table_1=false;
                        let condition_table_2=false;
                        let condition_champ_1=false;
                        let condition_champ_2=false;
                        for(j in tab[i].proprietes){
                            temp+=' ' + j + '="' + tab[i].proprietes[j] + '"';
                            /*#
                            
                              if(j==='nom_de_la_table' && tab[i].proprietes[j]==="tbl_projets"){
                                condition_table_1=true;
                              }
                              if(j==='type_element' && tab[i].proprietes[j]==="conteneur_de_table"){
                                condition_table_2=true;
                              }
                              if(j==='nom_du_champ' && tab[i].proprietes[j]==="chi__nut_projet"){
                                condition_champ_1=true;
                              }
                            
                              if(j==='type_element' && tab[i].proprietes[j]==="conteneur_de_champ"){
                                condition_champ_2=true;
                              }
                            */
                            if(avec_index === false && j === 'type_element' && tab[i].proprietes[j] === 'conteneur_d_index'){
                                ne_pas_prendre=true;
                            }
                        }
                        /*#
                          if(condition_table_1 && condition_table_2){
                                debugger
                          }
                        */
                        /*
                          if(condition_champ_1 && condition_champ_2){
                          debugger
                          }
                        */
                        if(!ne_pas_prendre){
                            temp+='>';
                            temp+=this.#recursuf_arbre_svg( tab , i , i + 1 , avec_index , position );
                            temp+='</g>';
                            str+=temp;
                        }
                    }
                }else{
                    if(avec_index === true){
                        var e=document.createElementNS( "http://www.w3.org/2000/svg" , le_typa );
                        var j={};
                        for(j in tab[i].proprietes){
                            e.setAttribute( j , tab[i].proprietes[j] );
                        }
                        if(tab[i].hasOwnProperty( 'contenu' )){
                            e.innerHTML=tab[i].contenu;
                        }
                        element_parent.appendChild( e );
                    }else{
                        str+='<' + le_typa;
                        var j={};
                        for(j in tab[i].proprietes){
                            if( typeof tab[i].proprietes[j] === 'string'){
                                str+=' ' + j + '="' + tab[i].proprietes[j].replace( /"/g , '&quot;' ) + '"';
                            }else{
                                str+=' ' + j + '="' + tab[i].proprietes[j] + '"';
                            }
                        }
                        if(tab[i].hasOwnProperty( 'contenu' )){
                            str+='>' + tab[i].contenu + '</' + le_typa + '>';
                        }else{
                            str+=' />';
                        }
                    }
                }
            }
        }
        return str;
    }
    /*
      =============================================================================================================
    */
    #svg_ajuster_la_position_des_liens( id_bdd ){
        var lst1=document.getElementById( 'refZnDessin' ).querySelectorAll( '[type_element="rectangle_de_base"]' );
        for( let i=0 ; i < lst1.length ; i++ ){
            if(lst1[i].getAttribute( 'id_bdd_de_la_base_en_cours' ) == id_bdd){
                var liste_des_paths=this.#svg_dessin.getElementById( lst1[i].getAttribute( 'id_svg_de_la_base_en_cours' ) ).getElementsByTagName( 'path' );
                for( let j=0 ; j < liste_des_paths.length ; j++ ){
                    if(liste_des_paths[j].getAttribute( 'type_element' )
                           && liste_des_paths[j].getAttribute( 'type_element' ) === 'reference_croisée'
                    ){
                        /*
                          
                          <path id="36" d="M 50 50 C 20 50 30 0 0 0" 
                          type_element="reference_croisée" id_svg_de_la_base_en_cours="0" 
                          id_svg_parent_table="4" id_svg_parent_champ="9" id_svg_enfant_table="21" 
                          id_svg_enfant_champ="32" nom_parent_table="tbl_zzzs" 
                          nom_parent_champ="chi_id_zzz" style="stroke:brown;stroke-width:3;fill:transparent;stroke-opacity:0.6;stroke-linejoin:round;stroke-linecap:round;"></path>
                        */
                        let id_svg_parent_table=parseInt( liste_des_paths[j].getAttribute( 'id_svg_parent_table' ) , 10 );
                        let id_svg_parent_champ=parseInt( liste_des_paths[j].getAttribute( 'id_svg_parent_champ' ) , 10 );
                        let id_svg_enfant_table=parseInt( liste_des_paths[j].getAttribute( 'id_svg_enfant_table' ) , 10 );
                        let id_svg_enfant_champ=parseInt( liste_des_paths[j].getAttribute( 'id_svg_enfant_champ' ) , 10 );
                        var parent_x=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_parent_table ).getAttribute( 'decallage_x' ) );
                        let refe_parent_gauche=false;
                        if(document.getElementById( 'refZnDessin' ).getElementById( id_svg_enfant_champ + 1 ).getAttribute( 'donnees_rev_du_champ' ).indexOf( 'refe_parent_gauche(1)' ) >= 0
                        ){
                            refe_parent_gauche=true;
                        }else{
                            var largeur_parent=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_parent_table + 1 ).getAttribute( 'width' ) );
                            parent_x+=largeur_parent;
                        }
                        var parent_y=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_parent_table ).getAttribute( 'decallage_y' ) );
                        parent_y+=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_parent_champ ).getAttribute( 'decallage_y' ) );
                        var enfant_x=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_enfant_table ).getAttribute( 'decallage_x' ) );
                        enfant_x+=this.#taille_bordure;
                        var enfant_y=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_enfant_table ).getAttribute( 'decallage_y' ) );
                        enfant_y+=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_enfant_champ ).getAttribute( 'decallage_y' ) );
                        let refe_enfant_droite=false;
                        if(document.getElementById( 'refZnDessin' ).getElementById( id_svg_enfant_champ + 1 ).getAttribute( 'donnees_rev_du_champ' ).indexOf( 'refe_enfant_droite(1)' ) >= 0
                        ){
                            refe_enfant_droite=true;
                            var largeur_enfant=parseFloat( document.getElementById( 'refZnDessin' ).getElementById( id_svg_enfant_table + 1 ).getAttribute( 'width' ) );
                            enfant_x+=largeur_enfant - this.#taille_bordure;
                        }
                        var ancien_chemin=liste_des_paths[j].getAttribute( 'd' );
                        var tab_chemin=[];
                        /* le chemin part de l'enfant */
                        /*  */
                        tab_chemin[0]='M';
                        tab_chemin[1]=enfant_x;
                        tab_chemin[2]=enfant_y + this.#hauteur_de_boite_affichage / 2;
                        tab_chemin[3]='C';
                        if(refe_enfant_droite === true){
                            tab_chemin[4]=enfant_x + 30;
                        }else{
                            tab_chemin[4]=enfant_x - 30;
                        }
                        tab_chemin[5]=enfant_y + this.#hauteur_de_boite_affichage / 2;
                        if(refe_parent_gauche === true){
                            tab_chemin[6]=parent_x - 30;
                        }else{
                            tab_chemin[6]=parent_x + 30;
                        }
                        tab_chemin[7]=parent_y + this.#hauteur_de_boite_affichage / 2;
                        tab_chemin[8]=parent_x;
                        tab_chemin[9]=parent_y + this.#hauteur_de_boite_affichage / 2;
                        var nouveau_chemin=tab_chemin.join( ' ' );
                        liste_des_paths[j].setAttribute( 'd' , nouveau_chemin );
                        for(let k in this.#svg_tableaux_des_references_amont_aval[id_bdd]){
                            if(this.#svg_tableaux_des_references_amont_aval[id_bdd][k]
                                   && this.#svg_tableaux_des_references_amont_aval[id_bdd][k].id_svg_enfant_table === id_svg_enfant_table
                                   && this.#svg_tableaux_des_references_amont_aval[id_bdd][k].id_svg_enfant_champ === id_svg_enfant_champ
                            ){
                                /*
                                  
                                  mise à jour de p222222
                                */
                                this.#svg_tableaux_des_references_amont_aval[id_bdd][k].p2[0]=parseInt( tab_chemin[8] , 10 );
                                this.#svg_tableaux_des_references_amont_aval[id_bdd][k].p2[1]=parseInt( tab_chemin[9] , 10 );
                                this.#svg_tableaux_des_references_amont_aval[id_bdd][k].p1[0]=parseInt( tab_chemin[1] , 10 );
                                this.#svg_tableaux_des_references_amont_aval[id_bdd][k].p1[1]=parseInt( tab_chemin[2] , 10 );
                                break;
                            }
                        }
                    }
                }
            }
        }
    }
    /*
      =============================================================================================================
    */
    #svg_ajuster_la_largeur_des_boites_de_la_table( tableau ){
        var id_svg_conteneur_table=tableau[0];
        var id_bdd=tableau[1];
        try{
            var id_svg_de_la_base_en_cours=this.#svg_dessin.getElementById( id_svg_conteneur_table ).getAttribute( 'id_svg_de_la_base_en_cours' );
        }catch(e){
            debugger;
        }
        var largeur_max=0;
        var groupe_table=this.#svg_dessin.getElementById( id_svg_conteneur_table );
        try{
            var lst=groupe_table.getElementsByTagName( 'g' );
        }catch(e){
            debugger;
        }
        for( i=0 ; i < lst.length ; i++ ){
            var bb=lst[i].getBBox();
            if(largeur_max < bb.width){
                largeur_max=Math.ceil( bb.width );
            }
        }
        /*
          try{
          var lst=groupe_table.getElementsByTagName( 'text' );
          }catch(e){
          debugger;
          }
          var i=0;
          for( i=0 ; i < lst.length ; i++ ){
          var bb=lst[i].getBBox();
          if(largeur_max < bb.width){
          largeur_max=Math.ceil( bb.width );
          }
          }
          
        */
        largeur_max+=2 * this.#taille_bordure;
        if(largeur_max < 40){
            largeur_max=40;
        }
        var position_haut=this.#taille_bordure;
        var lst=this.#svg_dessin.getElementById( id_svg_conteneur_table ).getElementsByTagName( '*' );
        /* nom de la table */
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'conteneur_de_nom_de_table'){
                    lst[i].decallage_x=this.#taille_bordure;
                    lst[i].decallage_y=position_haut;
                    lst[i].setAttribute( 'transform' , 'translate(' + this.#taille_bordure + ',' + position_haut + ')' );
                    position_haut+=this.#hauteur_de_boite_affichage;
                }else if(lst[i].getAttribute( 'type_element' ) === 'rectangle_de_nom_de_table'){
                    lst[i].setAttribute( 'width' , largeur_max );
                }
            }
        }
        /* champs */
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'conteneur_de_champ'){
                    var nom_du_champ=lst[i].getAttribute( 'nom_du_champ' );
                    lst[i].setAttribute( 'decallage_x' , this.#taille_bordure );
                    lst[i].setAttribute( 'decallage_y' , position_haut );
                    lst[i].setAttribute( 'transform' , 'translate(' + this.#taille_bordure + ',' + position_haut + ')' );
                    var j=0;
                    if(lst[i].style.display === 'inline'){
                        position_haut+=this.#hauteur_de_boite_affichage;
                    }else{
                    }
                }else if(lst[i].getAttribute( 'type_element' ) === 'rectangle_de_champ'){
                    lst[i].setAttribute( 'width' , largeur_max );
                }
            }
        }
        /* indexes */
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'conteneur_d_index'){
                    lst[i].setAttribute( 'decallage_x' , this.#taille_bordure );
                    lst[i].setAttribute( 'decallage_y' , position_haut );
                    lst[i].setAttribute( 'transform' , 'translate(' + this.#taille_bordure + ',' + position_haut + ')' );
                    position_haut+=this.#hauteur_de_boite_affichage;
                }else if(lst[i].getAttribute( 'type_element' ) === 'rectangle_d_index'){
                    lst[i].setAttribute( 'width' , largeur_max );
                }
            }
        }
        /* rectangle de table */
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' )){
                if(lst[i].getAttribute( 'type_element' ) === 'rectangle_de_table'){
                    lst[i].setAttribute( 'width' , largeur_max + 2 * this.#taille_bordure );
                    lst[i].setAttribute( 'height' , position_haut );
                }
            }
        }
    }
    /*
      
      =============================================================================================================
      function dessiner_le_svg
      pour les champs d'indexes <circle cx="-1" cy="10" r="2" stroke="rgb(0, 0, 0)" stroke-width="1" fill="yellowgreen" transform=""></circle>
    */
    #dessiner_le_svg(){
        var str='';
        this.#svg_dessin.innerHTML=str;
        /*
          pour chaque référence de base
        */
        var tableau_svg=[];
        var i={};
        for(i in this.#arbre){
            /*
              les indices peuvent commencer à n>0
              cette opération permet de transformet les n premiers en null
            */
            var tab=JSON.parse( JSON.stringify( this.#arbre[i].arbre_svg ) );
            /*
              
              il faut trouver le premier élément non null du tableau
              puis on dessine l'arbre sans les index car on a pu
              ajouter des champs après avoir mis les index
              
            */
            var j=0;
            for( j=0 ; j < tab.length ; j++ ){
                if(tab[j] !== null){
                    str+=this.#recursuf_arbre_svg( tab , -1 , j , false );
                    tableau_svg.push( j );
                    break;
                }else{
                    /* debugger; */
                }
            }
        }
        /*
          insertion du svg 
        */
        this.#svg_dessin.innerHTML=str;
        var liste_des_tables_deja_faites=[];
        var i={};
        for(i in this.#arbre){
            var tab=JSON.parse( JSON.stringify( this.#arbre[i].arbre_svg ) );
            /*
              
              insertion des index dans le svg 
            */
            var j=0;
            for( j=0 ; j < tab.length ; j++ ){
                if(tab[j] !== null){
                    if(tab[j].proprietes.type_element && tab[j].proprietes.type_element === 'conteneur_d_index'){
                        var deja_fait=false;
                        for( var nb1=0 ; nb1 < liste_des_tables_deja_faites.length ; nb1++ ){
                            if(liste_des_tables_deja_faites[nb1] === tab[j].id_parent){
                                deja_fait=true;
                                break;
                            }
                        }
                        if(deja_fait === false){
                            var conteneur_de_table=this.#svg_dessin.getElementById( tab[j].id_parent );
                            if(conteneur_de_table !== null){
                                /* on a peut être supprimé une table pour la recréer par exemple après un tri de champs */
                                var nombre_elements=conteneur_de_table.childNodes.length;
                                var position=(nombre_elements - 1) * this.#hauteur_de_boite_affichage + this.#taille_bordure;
                                this.#recursuf_arbre_svg( tab , tab[j].id_parent , j , true , conteneur_de_table , position );
                                liste_des_tables_deja_faites.push( tab[j].id_parent );
                            }
                        }
                    }
                }
            }
            /*
              
              ajustement de la largeur et de la hauteur des tables 
            */
            var j=0;
            for( j=0 ; j < tab.length ; j++ ){
                if(tab[j] !== null){
                    if(tab[j].proprietes.type_element && tab[j].proprietes.type_element === 'conteneur_de_table'){
                        this.#svg_ajuster_la_largeur_des_boites_de_la_table( [tab[j].id,tab[j].proprietes.id_bdd_de_la_base_en_cours] );
                    }
                }
            }
            this.#svg_ajuster_la_position_des_liens( i );
        }
        var i={};
        for(i in tableau_svg){
            this.#svg_ajuster_la_largeur_de_la_base( tableau_svg[i] );
        }
    }
    /*
      
      =============================================================================================================
      function ajuster_largeur_de_boite
    */
    #ajuster_largeur_de_boite( largeur_de_la_boite , texte ){
        var a=document.createElementNS( "http://www.w3.org/2000/svg" , 'text' );
        a.innerHTML=texte;
        a.setAttribute( 'x' , 10 );
        a.setAttribute( 'y' , 20 );
        this.#svg_dessin.appendChild( a );
        var b=a.getBBox();
        if(largeur_de_la_boite < b.width + 2){
            largeur_de_la_boite=parseInt( b.width , 10 ) + 2 * this.#taille_bordure;
        }
        a.remove();
        return largeur_de_la_boite;
    }
    /*
      =============================================================================================================
    */
    #corrige_meta_champ( texte_meta_rev , nouvelles_valeurs={} , nom_du_champ , table_permet_la_gestion_de='' ){
        /*
          
          ( champ , 'chd__dtc_utilisateur'),
          ( a_une_valeur_par_defaut , 1),
          ( la_valeur_par_defaut_est_caractere , 1),
          ( valeur_par_defaut , '2000-01-01 00:00:00'),
          ( nom_bref_du_champ , 'à faire chd__dtc_utilisateur'),
          ( typologie , 'chi')
          ( espece_du_champ , 'VARCHAR' )
          ( longueur_du_champ , '' )
          
          
        */
        let champ=nom_du_champ;
        /*#
          if('fld_lng_morceau_complet_modele' === nom_du_champ){
              debugger;
          }
        */
        let a_une_valeur_par_defaut=0;
        let espece_du_champ='';
        let longueur_du_champ='';
        let la_valeur_par_defaut_est_caractere=0;
        let valeur_par_defaut='';
        let cht_fonction_init='';
        let cht_fonction_tstchp='';
        let nom_bref_du_champ='';
        let libelle_du_champ='';
        let entete_distant_du_champ='';
        let suggestion_du_champ='';
        let description_du_champ='';
        let fonction_pour_liste1='';
        let libelle_grandeur='';
        let chi_id_parametre=0;
        let typologie='';
        let genre='1';
        let masquer_champ_dans_svg=0;
        let est_pas_cascade_quand_maj=0;
        let decimal_peut_etre_negatif=0;
        let refe_enfant_droite=0;
        let refe_parent_gauche=0;
        let est_libelle_lien=0;
        let reference_externe='';
        let obj1=this.__ig1.__rev1.rev_tm( texte_meta_rev );
        if(obj1.__xst === __xsu){
            let mat2=obj1.__xva;
            const l01=mat2.length;
            for( let l=1 ; l < l01 ; l=mat2[l][12] ){
                if(mat2[l][1] === 'meta' && mat2[l][2] === 'f'){
                    for( let k=l + 1 ; k < l01 ; k=mat2[k][12] ){
                        if(mat2[k][1] === 'genre_meta' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === '#' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === 'champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'champ' )){
                                mat2[k + 1][1]=nouvelles_valeurs.champ;
                            }
                            champ=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'nom_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'nom_du_champ' )){
                                mat2[k + 1][1]=nouvelles_valeurs.nom_du_champ;
                            }
                            nom_du_champ=mat2[k + 1][1];
                            champ=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'a_une_valeur_par_defaut' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'a_une_valeur_par_defaut' )){
                                mat2[k + 1][1]=nouvelles_valeurs.a_une_valeur_par_defaut;
                            }
                            a_une_valeur_par_defaut=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'espece_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'espece_du_champ' )){
                                mat2[k + 1][1]=nouvelles_valeurs.espece_du_champ.toUpperCase();
                            }
                            espece_du_champ=mat2[k + 1][1].toUpperCase();
                        }else if(mat2[k][1] === 'longueur_du_champ' && mat2[k][2] === 'f'){
                            if(mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                                if(nouvelles_valeurs.hasOwnProperty( 'longueur_du_champ' )){
                                    mat2[k + 1][1]=nouvelles_valeurs.longueur_du_champ;
                                }
                                longueur_du_champ=mat2[k + 1][1];
                            }else if(mat2[k][8] === 2 && mat2[k + 1][2] === 'c' && mat2[k + 2][2] === 'c'){
                                longueur_du_champ='' + mat2[k + 1][1] + ',' + mat2[k + 2][1] + '';
                            }
                        }else if(mat2[k][1] === 'la_valeur_par_defaut_est_caractere' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'la_valeur_par_defaut_est_caractere' )){
                                mat2[k + 1][1]=nouvelles_valeurs.la_valeur_par_defaut_est_caractere;
                            }
                            la_valeur_par_defaut_est_caractere=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'valeur_par_defaut' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'valeur_par_defaut' )){
                                mat2[k + 1][1]=nouvelles_valeurs.valeur_par_defaut;
                            }
                            valeur_par_defaut=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'cht_fonction_init' && mat2[k][2] === 'f'){
                            if(nouvelles_valeurs.hasOwnProperty( 'cht_fonction_init' )){
                                if(nouvelles_valeurs.cht_fonction_init.trim() === ''){
                                    cht_fonction_init='';
                                    debugger;
                                    continue;
                                }
                                mat2[k + 1][1]=nouvelles_valeurs.cht_fonction_init;
                            }
                            let objfi=this.__ig1.__rev1.m2t( mat2 , k );
                            if(objfi.__xst === __xsu){
                                cht_fonction_init=objfi.__xva;
                            }else{
                                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                            }
                        }else if(mat2[k][1] === 'cht_fonction_tstchp' && mat2[k][2] === 'f'){
                            if(nouvelles_valeurs.hasOwnProperty( 'cht_fonction_tstchp' )){
                                if(nouvelles_valeurs.cht_fonction_tstchp.trim() === ''){
                                    cht_fonction_tstchp='';
                                    debugger;
                                    continue;
                                }
                                mat2[k + 1][1]=nouvelles_valeurs.cht_fonction_tstchp;
                            }
                            let objfi=this.__ig1.__rev1.m2t( mat2 , k );
                            if(objfi.__xst === __xsu){
                                cht_fonction_tstchp=objfi.__xva;
                            }else{
                                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                            }
                        }else if(mat2[k][1] === 'nom_bref_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'nom_bref_du_champ' )){
                                mat2[k + 1][1]=nouvelles_valeurs.nom_bref_du_champ;
                            }
                            nom_bref_du_champ=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'libelle_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'libelle_du_champ' )){
                                mat2[k + 1][1]=nouvelles_valeurs.libelle_du_champ;
                            }
                            libelle_du_champ=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'entete_distant_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'entete_distant_du_champ' )){
                                mat2[k + 1][1]=nouvelles_valeurs.entete_distant_du_champ;
                            }
                            entete_distant_du_champ=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'suggestion_du_champ' && mat2[k][2] === 'f'){
                            /*
                              il peut y avoir plusieurs valeurs
                            */
                            if(mat2[k][8] === 0 || nouvelles_valeurs.hasOwnProperty( 'suggestion_du_champ' )){
                                /* on verra plus bas */
                                suggestion_du_champ='';
                            }else{
                                let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( mat2 , k , true , k + 1 );
                                if(obj3.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion du suggestion_du_champ pour le champ " + nom_du_champ + " "});
                                }
                                suggestion_du_champ=obj3.__xva;
                            }
                        }else if(mat2[k][1] === 'description_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            /*#
                              if(nom_du_champ === 'fld_bob_four_bobine'){
                                  debugger;
                              }
                            */
                            if(mat2[k][8] === 0 || nouvelles_valeurs.hasOwnProperty( 'description_du_champ' )){
                                /* on verra plus bas */
                                description_du_champ='';
                            }else{
                                let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( mat2 , k , true , k + 1 );
                                if(obj3.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion du description_du_champ pour le champ " + nom_du_champ + " "});
                                }
                                description_du_champ=obj3.__xva;
                            }
                        }else if(mat2[k][1] === 'fonction_pour_liste1' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'fonction_pour_liste1' )){
                                mat2[k + 1][1]=nouvelles_valeurs.fonction_pour_liste1;
                            }
                            fonction_pour_liste1=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'libelle_grandeur' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'libelle_grandeur' )){
                                mat2[k + 1][1]=nouvelles_valeurs.libelle_grandeur;
                            }
                            libelle_grandeur=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'chi_id_parametre' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'chi_id_parametre' )){
                                mat2[k + 1][1]=nouvelles_valeurs.chi_id_parametre;
                            }
                            chi_id_parametre=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'masquer_champ_dans_svg' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'masquer_champ_dans_svg' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.masquer_champ_dans_svg , 10 );
                            }
                            masquer_champ_dans_svg=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'est_pas_cascade_quand_maj' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'est_pas_cascade_quand_maj' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.est_pas_cascade_quand_maj , 10 );
                            }
                            est_pas_cascade_quand_maj=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'decimal_peut_etre_negatif' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'decimal_peut_etre_negatif' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.decimal_peut_etre_negatif , 10 );
                            }
                            decimal_peut_etre_negatif=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'refe_enfant_droite' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'refe_enfant_droite' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.refe_enfant_droite , 10 );
                            }
                            refe_enfant_droite=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'refe_parent_gauche' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'refe_parent_gauche' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.refe_parent_gauche , 10 );
                            }
                            refe_parent_gauche=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'est_libelle_lien' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'est_libelle_lien' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.est_libelle_lien , 10 );
                            }
                            est_libelle_lien=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'typologie' && mat2[k][2] === 'f'){
                            if(mat2[k][8] === 0){
                                if(nouvelles_valeurs.hasOwnProperty( 'typologie' )){
                                    typologie=nouvelles_valeurs.typologie;
                                }
                            }else{
                                if(nouvelles_valeurs.hasOwnProperty( 'typologie' )){
                                    mat2[k + 1][1]=nouvelles_valeurs.typologie;
                                }
                                typologie=mat2[k + 1][1];
                            }
                        }else if(mat2[k][1] === 'genre' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'genre' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.genre , 10 );
                            }
                            genre=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'reference_externe' && mat2[k][2] === 'f' && mat2[k][8] === 3){
                            reference_externe='(' + mat2[k + 1][1] + ',\'' + mat2[k + 2][1] + '\',\'' + mat2[k + 3][1] + '\')';
                            if(nouvelles_valeurs.hasOwnProperty( 'reference_externe' )){
                                debugger;
                                mat2[k + 1][1]=nouvelles_valeurs.reference_externe;
                            }
                        }else if(mat2[k][1] === 'longueur_du_champ' && mat2[k][2] === 'f' && mat2[k][8] === 0){
                        }else if(mat2[k][1] === '' && mat2[k][2] === 'f' && mat2[k][8] === 2){
                            debugger;
                            /* plus utilisé */
                        }else{
                            console.log( '%c meta "' + mat2[k][1] + '" non traité pour nom_du_champ=' + nom_du_champ + '' , 'background:yellow;color:red;' );
                        }
                    }
                }
            }
        }else{
            debugger;
        }
        let o1='';
        if(nom_du_champ === '' && champ !== ''){
            nom_du_champ=champ;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'refe_enfant_droite' )
               && (nouvelles_valeurs.refe_enfant_droite === '1'
                   || nouvelles_valeurs.refe_enfant_droite === 1)
        ){
            refe_enfant_droite=1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'reference_externe' ) && nouvelles_valeurs.reference_externe !== ''){
            reference_externe=nouvelles_valeurs.reference_externe;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'reference_externe' ) && nouvelles_valeurs.reference_externe !== ''){
            reference_externe=nouvelles_valeurs.reference_externe;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'espece_du_champ' ) && nouvelles_valeurs.espece_du_champ !== ''){
            espece_du_champ=nouvelles_valeurs.espece_du_champ;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'suggestion_du_champ' ) && nouvelles_valeurs.suggestion_du_champ !== ''){
            suggestion_du_champ=nouvelles_valeurs.suggestion_du_champ;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'description_du_champ' ) && nouvelles_valeurs.description_du_champ !== ''){
            if(nouvelles_valeurs.description_du_champ !== ''){
                description_du_champ='\'' + nouvelles_valeurs.description_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'';
            }else{
                description_du_champ='';
            }
        }
        if(nouvelles_valeurs.hasOwnProperty( 'fonction_pour_liste1' ) && nouvelles_valeurs.fonction_pour_liste1 !== ''){
            fonction_pour_liste1=nouvelles_valeurs.fonction_pour_liste1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'libelle_grandeur' ) && nouvelles_valeurs.libelle_grandeur !== ''){
            libelle_grandeur=nouvelles_valeurs.libelle_grandeur;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'chi_id_parametre' ) && nouvelles_valeurs.chi_id_parametre !== ''){
            chi_id_parametre=nouvelles_valeurs.chi_id_parametre;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'refe_parent_gauche' )
               && (nouvelles_valeurs.refe_parent_gauche === '1'
                   || nouvelles_valeurs.refe_parent_gauche === 1)
        ){
            refe_parent_gauche=1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'est_libelle_lien' )
               && (nouvelles_valeurs.est_libelle_lien === '1'
                   || nouvelles_valeurs.est_libelle_lien === 1)
        ){
            est_libelle_lien=1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'masquer_champ_dans_svg' )
               && (nouvelles_valeurs.masquer_champ_dans_svg === '1'
                   || nouvelles_valeurs.masquer_champ_dans_svg === 1)
        ){
            masquer_champ_dans_svg=1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'est_pas_cascade_quand_maj' )
               && (nouvelles_valeurs.est_pas_cascade_quand_maj === '1'
                   || nouvelles_valeurs.est_pas_cascade_quand_maj === 1)
        ){
            est_pas_cascade_quand_maj=1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'decimal_peut_etre_negatif' )
               && (nouvelles_valeurs.decimal_peut_etre_negatif === '1'
                   || nouvelles_valeurs.decimal_peut_etre_negatif === 1)
        ){
            decimal_peut_etre_negatif=1;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'entete_distant_du_champ' ) && nouvelles_valeurs.entete_distant_du_champ !== ''){
            entete_distant_du_champ=nouvelles_valeurs.entete_distant_du_champ;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'cht_fonction_init' ) && nouvelles_valeurs.cht_fonction_init !== ''){
            cht_fonction_init=nouvelles_valeurs.cht_fonction_init;
        }
        if(nouvelles_valeurs.hasOwnProperty( 'cht_fonction_tstchp' ) && nouvelles_valeurs.cht_fonction_tstchp !== ''){
            cht_fonction_tstchp=nouvelles_valeurs.cht_fonction_tstchp;
        }
        if(espece_du_champ === '' && genre !== ''){
            for(let i in this.__ig1.__liste_des_genres){
                if(genre == this.__ig1.__liste_des_genres[i].chi_id_genre){
                    espece_du_champ=this.__ig1.__liste_des_genres[i].chp_espece_genre.toUpperCase();
                    if(this.__ig1.__liste_des_genres[i].che_longueur_genre !== null
                           && this.__ig1.__liste_des_genres[i].che_longueur_genre !== 0
                    ){
                        longueur_du_champ=this.__ig1.__liste_des_genres[i].che_longueur_genre;
                    }
                    break;
                }
            }
        }
        if(nom_bref_du_champ === '' || nom_bref_du_champ.indexOf( 'à faire' ) >= 0 || nom_bref_du_champ.indexOf( 'A faire' ) >= 0){
            let tab=nom_du_champ.split( '_' );
            if(nom_bref_du_champ === ''){
                if(nom_du_champ.substr( 0 , 2 ) === 'ch' && tab.length === 3){
                    tab.splice( 0 , 1 );
                    if(tab.length >= 2){
                        tab.splice( tab.length - 1 , 1 );
                    }
                    nom_bref_du_champ=tab.join( ' ' );
                }else{
                    nom_bref_du_champ=nom_du_champ.replace( /_d_/g , ' d\'' ).replace( /_/g , ' ' );
                }
            }else{
                if(tab.length >= 2){
                    tab.splice( 0 , 1 );
                }
                if(tab.length >= 2){
                    tab.splice( tab.length - 1 , 1 );
                }
                nom_bref_du_champ=tab.join( ' ' );
            }
        }
        if(libelle_du_champ === '' || libelle_du_champ.indexOf( 'à faire' ) >= 0 || libelle_du_champ.indexOf( 'A faire' ) >= 0){
            let tab=nom_du_champ.split( '_' );
            if(libelle_du_champ === ''){
                if(nom_du_champ.substr( 0 , 2 ) === 'ch' && tab.length === 3){
                    tab.splice( 0 , 1 );
                    if(tab.length >= 2){
                        tab.splice( tab.length - 1 , 1 );
                    }
                    libelle_du_champ=tab.join( ' ' );
                }else{
                    libelle_du_champ=nom_du_champ.replace( /_d_/g , ' d\'' ).replace( /_/g , ' ' );
                }
            }else{
                if(tab.length >= 2){
                    tab.splice( 0 , 1 );
                }
                if(tab.length >= 2){
                    tab.splice( tab.length - 1 , 1 );
                }
                libelle_du_champ=tab.join( ' ' );
            }
        }
        /*
          if(entete_distant_du_champ === '' || entete_distant_du_champ === nom_bref_du_champ){
          if(table_permet_la_gestion_de !== ''){
          entete_distant_du_champ=nom_bref_du_champ + ' ' + table_permet_la_gestion_de;
          }else{
          console.log( '%cRECUPERER LE NOM DE LA TABLE' , 'background:red;color:yellow;' );
          entete_distant_du_champ=nom_bref_du_champ;
          }
          }
        */
        o1+='meta(';
        o1+='    genre_meta(champ),';
        o1+='    nom_du_champ(\'' + nom_du_champ + '\'),';
        /* o1+='    champ(\'' + champ + '\'),'; */
        if(nom_bref_du_champ.indexOf( '\\\'' ) >= 0){
            o1+='    nom_bref_du_champ(\'' + nom_bref_du_champ + '\'),';
        }else{
            o1+='    nom_bref_du_champ(\'' + nom_bref_du_champ.replace( /\'/g , '\\\'' ) + '\'),';
        }
        if(libelle_du_champ.indexOf( '\\\'' ) >= 0){
            o1+='    libelle_du_champ(\'' + libelle_du_champ + '\'),';
        }else{
            o1+='    libelle_du_champ(\'' + libelle_du_champ.replace( /\'/g , '\\\'' ) + '\'),';
        }
        if(entete_distant_du_champ !== ''){
            if(entete_distant_du_champ.indexOf( '\\\'' ) >= 0){
                o1+='    entete_distant_du_champ(\'' + entete_distant_du_champ + '\'),';
            }else{
                o1+='    entete_distant_du_champ(\'' + entete_distant_du_champ.replace( /\'/g , '\\\'' ) + '\'),';
            }
        }
        /*#
          if(nom_du_champ === 'fld_nom_modele'){
              debugger;
          }
        */
        if(suggestion_du_champ !== ''){
            o1+='    suggestion_du_champ(' + suggestion_du_champ + '),';
        }
        /*#
          if(nom_du_champ === 'fld_bob_four_bobine'){
              debugger;
          }
        */
        if(description_du_champ !== ''){
            o1+='    description_du_champ(' + description_du_champ + '),';
        }
        if(fonction_pour_liste1 !== ''){
            if(fonction_pour_liste1.indexOf( '\\\'' ) >= 0){
                o1+='    fonction_pour_liste1(\'' + fonction_pour_liste1 + '\'),';
            }else{
                o1+='    fonction_pour_liste1(\'' + fonction_pour_liste1.replace( /\'/g , '\\\'' ) + '\'),';
            }
        }
        if(libelle_grandeur !== ''){
            if(libelle_grandeur.indexOf( '\\\'' ) >= 0){
                o1+='    libelle_grandeur(\'' + libelle_grandeur + '\'),';
            }else{
                o1+='    libelle_grandeur(\'' + libelle_grandeur.replace( /\'/g , '\\\'' ) + '\'),';
            }
        }
        if(chi_id_parametre !== '' && chi_id_parametre !== 0 && chi_id_parametre !== '0'){
            if(libelle_grandeur.indexOf( '\\\'' ) >= 0){
                o1+='    chi_id_parametre(\'' + chi_id_parametre + '\'),';
            }else{
                o1+='    chi_id_parametre(\'' + chi_id_parametre.replace( /\'/g , '\\\'' ) + '\'),';
            }
        }
        o1+='    typologie(' + typologie + '),';
        o1+='    genre(' + genre + '),';
        /* o1+='    espece_du_champ(' + espece_du_champ + '),'; */
        if(refe_enfant_droite === 1){
            o1+='    refe_enfant_droite(' + refe_enfant_droite + '),';
        }
        if(refe_parent_gauche === 1){
            o1+='    refe_parent_gauche(' + refe_parent_gauche + '),';
        }
        if(est_libelle_lien === 1){
            o1+='    est_libelle_lien(' + est_libelle_lien + '),';
        }
        if(masquer_champ_dans_svg === 1){
            o1+='    masquer_champ_dans_svg(' + masquer_champ_dans_svg + '),';
        }
        if(est_pas_cascade_quand_maj === 1){
            o1+='    est_pas_cascade_quand_maj(' + est_pas_cascade_quand_maj + '),';
        }
        if(decimal_peut_etre_negatif === 1){
            o1+='    decimal_peut_etre_negatif(' + decimal_peut_etre_negatif + '),';
        }
        if(reference_externe !== ''){
            o1+='    reference_externe' + reference_externe + ',';
        }
        if(espece_du_champ === 'TEXT'){
            if(longueur_du_champ === ''){
                console.log( '%c 01 longueur corrigee pour champ=' + champ , 'background:yellow;color:red;' );
                longueur_du_champ='10.200';
            }else{
                let tab1=longueur_du_champ.split( '.' );
                if(tab1.length === 2 && this.__ig1.est_entier( tab1[0] ) && this.__ig1.est_entier( tab1[1] )){
                    /* console.log('%c 04 longueur OK pour champ='+champ , 'background:lime;color:red;') */
                }else{
                    if(tab1.length === 1 && this.__ig1.est_entier( tab1[0] )){
                        longueur_du_champ=tab1[0] + '.200';
                        console.log( '%c 02 longueur corrigee pour champ=' + champ , 'background:yellow;color:red;' );
                    }else{
                        console.log( '%c 03 longueur à corriger pour champ=' + champ , 'background:yellow;color:red;' );
                    }
                }
            }
        }
        if(nouvelles_valeurs.hasOwnProperty( 'longueur_du_champ' )){
            if(nouvelles_valeurs.longueur_du_champ !== ''){
                o1+='    longueur_du_champ(' + nouvelles_valeurs.longueur_du_champ + ')';
                longueur_du_champ=nouvelles_valeurs.longueur_du_champ;
            }
        }else if(longueur_du_champ !== ''){
            o1+='    longueur_du_champ(' + longueur_du_champ + ')';
        }
        if(cht_fonction_init !== ''){
            o1+='    cht_fonction_init(' + cht_fonction_init + ')';
        }
        if(cht_fonction_tstchp !== ''){
            o1+='    cht_fonction_tstchp(' + cht_fonction_tstchp + ')';
        }
        o1+=')';
        let obj2=this.__ig1.__rev1.rev_tm( o1 );
        if(obj2.__xst === __xsu){
            let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( obj2.__xva , 0 , true , 1 );
            if(obj3.__xst === __xsu){
                o1=obj3.__xva;
            }else{
                debugger;
            }
        }else{
            debugger;
        }
        /*#
          if(nom_du_champ === 'fld_bob_four_bobine'){
              debugger;
          }
        */
        return({
                 /*  */
                "__xst" : __xsu ,
                "texte" : o1 ,
                "champ" : champ ,
                "nom_du_champ" : champ ,
                "a_une_valeur_par_defaut" : a_une_valeur_par_defaut ,
                "la_valeur_par_defaut_est_caractere" : la_valeur_par_defaut_est_caractere ,
                "valeur_par_defaut" : valeur_par_defaut ,
                "cht_fonction_init" : cht_fonction_init ,
                "cht_fonction_tstchp" : cht_fonction_tstchp ,
                "nom_bref_du_champ" : nom_bref_du_champ ,
                "libelle_du_champ" : libelle_du_champ ,
                "entete_distant_du_champ" : entete_distant_du_champ ,
                "suggestion_du_champ" : suggestion_du_champ ,
                "description_du_champ" : description_du_champ ,
                "fonction_pour_liste1" : fonction_pour_liste1 ,
                "libelle_grandeur" : libelle_grandeur ,
                "chi_id_parametre" : chi_id_parametre ,
                "typologie" : typologie ,
                "masquer_champ_dans_svg" : masquer_champ_dans_svg ,
                "est_pas_cascade_quand_maj" : est_pas_cascade_quand_maj ,
                "decimal_peut_etre_negatif" : decimal_peut_etre_negatif ,
                "refe_enfant_droite" : refe_enfant_droite ,
                "refe_parent_gauche" : refe_parent_gauche ,
                "espece_du_champ" : espece_du_champ ,
                "longueur_du_champ" : longueur_du_champ ,
                "genre" : genre ,
                "est_libelle_lien" : est_libelle_lien ,
                "reference_externe" : reference_externe
            });
    }
    /*
      =============================================================================================================
    */
    #corrige_meta_index( texte_meta_rev , nouvelles_valeurs={} , nom_de_l_index ){
        /*
          meta(
          #(),
          ( index , 'idx_titre_unique'),
          ( message , 'bla')
          )
        */
        let table='';
        let message='';
        let obj1=this.__ig1.__rev1.rev_tm( texte_meta_rev );
        if(obj1.__xst === __xsu){
            let mat2=obj1.__xva;
            let l01=mat2.length;
            for( let l=1 ; l < l01 ; l=mat2[l][12] ){
                if(mat2[l][1] === 'meta' && mat2[l][2] === 'f'){
                    for( let k=l + 1 ; k < l01 ; k=mat2[k][12] ){
                        if(mat2[k][1] === 'genre_meta' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === '#' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === 'message' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'message' )){
                                mat2[k + 1][1]=nouvelles_valeurs.message;
                            }
                            message=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'nom_de_l_index' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'nom_de_l_index' )){
                                mat2[k + 1][1]=nouvelles_valeurs.nom_de_l_index;
                            }
                            nom_de_l_index=mat2[k + 1][1];
                        }else if(mat2[k][1] === '' && mat2[k][2] === 'f' && mat2[k][8] === 2){
                            if(mat2[k + 1][1] === 'message' && mat2[k + 1][2] === 'c' && mat2[k + 2][2] === 'c'){
                                message=mat2[k + 2][1];
                            }
                        }else{
                            debugger;
                        }
                    }
                }
            }
        }else{
            debugger;
        }
        let o1='';
        o1+='meta(';
        o1+=' nom_de_l_index(' + nom_de_l_index + '),';
        o1+=' genre_meta(index_de_table),';
        o1+=' message(\'' + message + '\'),';
        o1+=')';
        let obj2=this.__ig1.__rev1.rev_tm( o1 );
        if(obj2.__xst === __xsu){
            let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( obj2.__xva , 0 , true , 1 );
            if(obj3.__xst === __xsu){
                o1=obj3.__xva;
            }else{
                debugger;
            }
        }else{
            debugger;
        }
        return({"texte" : o1 ,"message" : message});
    }
    /*
      =============================================================================================================
    */
    #corrige_meta_table( texte_meta_rev , nouvelles_valeurs={} , nom_de_la_table_en_parametre_pour_debug=null ){
        let table='';
        let nom_de_la_table='';
        let transform_table_sur_svg='';
        let decallage_x=0;
        let decallage_y=0;
        let rang_de_la_table=0;
        let obj1=this.__ig1.__rev1.rev_tm( texte_meta_rev );
        for(let i in this.#liste_des_meta_table){
            this.#liste_des_meta_table[i].valeur_normale_pour_meta=null;
            this.#liste_des_meta_table[i].valeur_brut_pour_meta=null;
        }
        if(obj1.__xst === __xsu){
            let mat2=obj1.__xva;
            let l01=mat2.length;
            for( let l=1 ; l < l01 ; l=mat2[l][12] ){
                if(mat2[l][1] === 'meta' && mat2[l][2] === 'f'){
                    for( let k=l + 1 ; k < l01 ; k=mat2[k][12] ){
                        if(mat2[k][1] === 'genre_meta' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === '#' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === 'table' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'table' )){
                                mat2[k + 1][1]=nouvelles_valeurs.table;
                            }
                            table=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'nom_de_la_table' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'nom_de_la_table' )){
                                mat2[k + 1][1]=nouvelles_valeurs.nom_de_la_table;
                            }
                            nom_de_la_table=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'rang_de_la_table' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'rang_de_la_table' )){
                                mat2[k + 1][1]=parseInt( nouvelles_valeurs.rang_de_la_table , 10 );
                            }
                            rang_de_la_table=parseInt( mat2[k + 1][1] , 10 );
                        }else if(mat2[k][1] === 'transform_table_sur_svg' && mat2[k][2] === 'f'){
                            for( var j=k + 1 ; j < l01 ; j=mat2[j][12] ){
                                if('translate' === mat2[j][1] && mat2[j][8] === 2){
                                    if(nouvelles_valeurs.hasOwnProperty( 'decallage_x' )){
                                        mat2[j + 1][1]=parseInt( nouvelles_valeurs.decallage_x , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 1][1]+=0.5;
                                        }
                                    }else{
                                        mat2[j + 1][1]=parseInt( mat2[j + 1][1] , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 1][1]+=0.5;
                                        }
                                    }
                                    decallage_x=mat2[j + 1][1];
                                    if(nouvelles_valeurs.hasOwnProperty( 'decallage_y' )){
                                        mat2[j + 2][1]=parseInt( nouvelles_valeurs.decallage_y , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 2][1]+=0.5;
                                        }
                                    }else{
                                        mat2[j + 2][1]=parseInt( mat2[j + 2][1] , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 2][1]+=0.5;
                                        }
                                    }
                                    decallage_y=mat2[j + 2][1];
                                }
                            }
                            if(mat2.length === k + 1){
                                debugger;
                                transform_table_sur_svg='transform_base_sur_svg(translate(10,10))';
                            }else{
                                var obj=this.__ig1.__rev1.matrice_vers_source_rev1( mat2 , k , false , k + 1 );
                                if(obj.__xst === __xsu){
                                    transform_table_sur_svg=obj.__xva;
                                }else{
                                    debugger;
                                }
                            }
                        }else{
                            let trouve=false;
                            if(mat2[k][2] === 'f' && mat2[k][1] === 'transform_base_sur_svg'){
                                if(mat2[k + 1][1] === 'translate' && mat2[k + 1][2] === 'f' && mat2[k + 1][8] === 2){
                                    transform_table_sur_svg='translate(' + mat2[k + 2][1] + ' , ' + mat2[k + 3][1] + ')';
                                    decallage_x=parseInt( mat2[k + 2][1] , 10 );
                                    decallage_y=parseInt( mat2[k + 3][1] , 10 );
                                }
                                trouve=true;
                            }else if(mat2[k][2] === 'f'){
                                for(let l in this.#liste_des_meta_table){
                                    if(this.#liste_des_meta_table[l].nom_du_meta_table === mat2[k][1]){
                                        if(mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                                            if(nouvelles_valeurs.hasOwnProperty( mat2[k][1] )){
                                                mat2[k + 1][1]=nouvelles_valeurs[mat2[k][1]];
                                            }
                                            this.#liste_des_meta_table[l].valeur_normale_pour_meta=this.__ig1.__rev1.ma_constante( mat2[k + 1] );
                                            this.#liste_des_meta_table[l].valeur_brut_pour_meta=this.__ig1.__rev1.ma_constante_inverse( mat2[k + 1] );
                                        }else{
                                            this.#liste_des_meta_table[l].valeur_normale_pour_meta='\'\'';
                                            this.#liste_des_meta_table[l].valeur_brut_pour_meta='';
                                        }
                                        trouve=true;
                                        break;
                                    }
                                }
                            }
                            if(trouve === false){
                                debugger;
                            }
                            /* console.log( mat2[k][1] + ' vide ' ); */
                        }
                    }
                }
            }
        }else{
            debugger;
        }
        let o1='';
        o1+='meta(';
        if(nom_de_la_table === '' && table !== ''){
            nom_de_la_table=table;
        }
        if(nom_de_la_table !== '' && table === ''){
            table=nom_de_la_table;
        }
        /*
          if(nom_de_la_table === 'tbl_modeles' || nom_de_la_table === 'modele_fils_attaches'){
          debugger;
          }
        */
        o1+=' nom_de_la_table(\'' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        o1+=' table(\'' + table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        o1+=' genre_meta(table_de_base),';
        for(let l in this.#liste_des_meta_table){
            let le_meta_table=this.#liste_des_meta_table[l];
            if('rang_de_la_table' === le_meta_table.nom_du_meta_table){
                o1+=' rang_de_la_table(' + rang_de_la_table + ')';
            }else if(nouvelles_valeurs.hasOwnProperty( le_meta_table.nom_du_meta_table )){
                if(false && le_meta_table.nom_du_meta_table === "fonctions_coherence_sql1"){
                    o1+=' ' + le_meta_table.nom_du_meta_table + '(' + nouvelles_valeurs[le_meta_table.nom_du_meta_table] + '),';
                    debugger;
                }else{
                    le_meta_table.valeur_brut_pour_meta=nouvelles_valeurs[le_meta_table.nom_du_meta_table].replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' );
                    if(le_meta_table.zone_html2 === 'un_zero'){
                        if(le_meta_table.valeur_brut_pour_meta === '1' || le_meta_table.valeur_brut_pour_meta === 1){
                            o1+=' ' + le_meta_table.nom_du_meta_table + '(' + le_meta_table.valeur_brut_pour_meta.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
                        }
                    }else{
                        if(le_meta_table.valeur_brut_pour_meta !== ''){
                            o1+=' ' + le_meta_table.nom_du_meta_table + '(\'' + le_meta_table.valeur_brut_pour_meta.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
                        }else{
                            if(le_meta_table.doit_etre_dans_meta === true){
                                o1+=' ' + le_meta_table.nom_du_meta_table + '(\'\'),';
                            }
                        }
                    }
                }
            }else{
                if(le_meta_table.valeur_normale_pour_meta === '\'\''
                       || le_meta_table.valeur_normale_pour_meta === ''
                       || le_meta_table.valeur_normale_pour_meta === null
                ){
                    if(le_meta_table.doit_etre_dans_meta === true){
                        o1+=' ' + le_meta_table.nom_du_meta_table + '(\'\'),';
                    }
                }else{
                    if(le_meta_table.zone_html2 === 'un_zero'){
                        if(this.#liste_des_meta_table[l].valeur_normale_pour_meta === '1'
                               || this.#liste_des_meta_table[l].valeur_normale_pour_meta === 1
                        ){
                            o1+=' ' + le_meta_table.nom_du_meta_table + '(' + this.#liste_des_meta_table[l].valeur_normale_pour_meta + '),';
                        }
                    }else{
                        o1+=' ' + le_meta_table.nom_du_meta_table + '(' + this.#liste_des_meta_table[l].valeur_normale_pour_meta + '),';
                    }
                }
            }
        }
        if(nouvelles_valeurs.hasOwnProperty( 'decallage_x' )
               && nouvelles_valeurs.hasOwnProperty( 'decallage_y' )
               && this.__ig1.est_num( nouvelles_valeurs.decallage_x )
               && this.__ig1.est_num( nouvelles_valeurs.decallage_y )
        ){
            o1+=' transform_base_sur_svg(translate(' + nouvelles_valeurs.decallage_x + ' , ' + nouvelles_valeurs.decallage_y + '))';
        }else{
            o1+=' transform_table_sur_svg(' + transform_table_sur_svg + ')';
        }
        o1+=')';
        let obj2=this.__ig1.__rev1.rev_tm( o1 );
        if(obj2.__xst === __xsu){
            let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( obj2.__xva , 0 , true , 1 );
            if(obj3.__xst === __xsu){
                o1=obj3.__xva;
            }else{
                debugger;
            }
        }else{
            debugger;
        }
        let ret={"texte" : o1 ,"decallage_x" : decallage_x ,"decallage_y" : decallage_y};
        for(let l in this.#liste_des_meta_table){
            ret[this.#liste_des_meta_table[l].nom_du_meta_table]=this.#liste_des_meta_table[l].valeur_brut_pour_meta === null ?
              ( 
                ''
              ) : ( 
                this.#liste_des_meta_table[l].valeur_brut_pour_meta
              );
        }
        ret['rang_de_la_table']=rang_de_la_table;
        /*
          if(nom_de_la_table_en_parametre_pour_debug==='tbl_utilisateurs'){
          debugger
          }
        */
        return ret;
    }
    /*
      =============================================================================================================
    */
    #corrige_meta_base( texte_meta_rev , nouvelles_valeurs={} ){
        /*
          meta(
          ( default_charset , 'utf8mb4'),
          ( collate , 'utf8mb4_unicode_ci'),
          ( transform_base_sur_svg , transform( translate( 3.5 , 8.5 ) ))
          ),
          var obj=this.__ig1.__rev1.matrice_vers_source_rev1( nouvelle_matrice , 0 , false , 1 );
          if(obj.__xst === __xsu){
        */
        let default_charset='';
        let collate='';
        let transform_base_sur_svg='';
        let decallage_x=0;
        let decallage_y=0;
        let obj1=this.__ig1.__rev1.rev_tm( texte_meta_rev );
        if(obj1.__xst === __xsu){
            let mat2=obj1.__xva;
            let l01=mat2.length;
            for( let l=1 ; l < l01 ; l=mat2[l][12] ){
                if(mat2[l][1] === 'meta' && mat2[l][2] === 'f'){
                    for( let k=l + 1 ; k < l01 ; k=mat2[k][12] ){
                        if(mat2[k][1] === 'genre_meta' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === '#' && mat2[k][2] === 'f'){
                        }else if(mat2[k][1] === 'default_charset' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'default_charset' )){
                                mat2[k + 1][1]=nouvelles_valeurs.default_charset;
                            }
                            default_charset=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'collate' && mat2[k][2] === 'f' && mat2[k][8] === 1 && mat2[k + 1][2] === 'c'){
                            if(nouvelles_valeurs.hasOwnProperty( 'collate' )){
                                mat2[k + 1][1]=nouvelles_valeurs.collate;
                            }
                            collate=mat2[k + 1][1];
                        }else if(mat2[k][1] === 'transform_base_sur_svg' && mat2[k][2] === 'f'){
                            for( var j=k + 1 ; j < l01 ; j=mat2[j][12] ){
                                if('translate' === mat2[j][1] && mat2[j][8] === 2){
                                    if(nouvelles_valeurs.hasOwnProperty( 'decallage_x' )){
                                        mat2[j + 1][1]=parseInt( nouvelles_valeurs.decallage_x , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 1][1]+=0.5;
                                        }
                                    }else{
                                        mat2[j + 1][1]=parseInt( mat2[j + 1][1] , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 1][1]+=0.5;
                                        }
                                    }
                                    decallage_x=mat2[j + 1][1];
                                    if(nouvelles_valeurs.hasOwnProperty( 'decallage_y' )){
                                        mat2[j + 2][1]=parseInt( nouvelles_valeurs.decallage_y , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 2][1]+=0.5;
                                        }
                                    }else{
                                        mat2[j + 2][1]=parseInt( mat2[j + 2][1] , 10 );
                                        if(this.#taille_bordure% 2 !== 0){
                                            mat2[j + 2][1]+=0.5;
                                        }
                                    }
                                    decallage_y=mat2[j + 2][1];
                                }
                            }
                            transform_base_sur_svg='translate(' + decallage_x + ',' + decallage_y + ')';
                            /*
                              var obj=this.__ig1.__rev1.matrice_vers_source_rev1( mat2 , k , false , k + 1 );
                              if(obj.__xst === __xsu){
                              transform_base_sur_svg=obj.__xva;
                              }else{
                              debugger;
                              }
                            */
                            /* collate=mat2[k + 1][1]; */
                        }else if(mat2[k][1] === '' && mat2[k][2] === 'f' && mat2[k][8] === 2){
                            if(mat2[k + 1][1] === 'default_charset' && mat2[k + 1][2] === 'c' && mat2[k + 2][2] === 'c'){
                                default_charset=mat2[k + 2][1];
                            }else if(mat2[k + 1][1] === 'collate' && mat2[k + 1][2] === 'c' && mat2[k + 2][2] === 'c'){
                                collate=mat2[k + 2][1];
                            }else if(mat2[k + 1][1] === 'transform_base_sur_svg' && mat2[k + 1][2] === 'c' && mat2[k + 2][2] === 'f'){
                                var obj=this.__ig1.__rev1.matrice_vers_source_rev1( mat2 , k + 2 , false , k + 3 );
                                if(obj.__xst === __xsu){
                                    transform_base_sur_svg=obj.__xva;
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
        }else{
            debugger;
        }
        let o1='';
        o1+='meta(';
        o1+=' #(),';
        o1+=' genre_meta(base_de_données),';
        o1+=' default_charset(\'' + default_charset.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        o1+=' collate(\'' + collate.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
        o1+=' transform_base_sur_svg(' + transform_base_sur_svg + '),';
        o1+=')';
        let obj2=this.__ig1.__rev1.rev_tm( o1 );
        if(obj2.__xst === __xsu){
            let obj3=this.__ig1.__rev1.matrice_vers_source_rev1( obj2.__xva , 0 , true , 1 );
            if(obj3.__xst === __xsu){
                o1=obj3.__xva;
            }else{
                debugger;
            }
        }else{
            debugger;
        }
        return({"texte" : o1 ,"decallage_x" : decallage_x ,"decallage_y" : decallage_y ,"collate" : collate ,"default_charset" : default_charset});
    }
    /*
      =============================================================================================================
      on parcours l'arbre svg pour reconstruire le rev
      function creer_rev_de_la_base_a_partir_de_svg
    */
    #creer_rev_de_la_base_a_partir_de_svg( id_bdd_de_la_base ){
        var t='';
        var lst=document.getElementsByTagName( 'g' );
        var racine_du_svg=null;
        var i=0;
        for( i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'id_bdd_de_la_base_en_cours' )
                   && parseInt( lst[i].getAttribute( 'id_bdd_de_la_base_en_cours' ) , 10 ) === id_bdd_de_la_base
            ){
                racine_du_svg=lst[i];
                break;
            }
        }
        if(racine_du_svg === null){
            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : this.__ig1.nl2() + 'il y a eu un problème lors de la récupération de l\'arbre svg'} ));
        }
        this.#id_svg_de_la_base_en_cours=parseInt( racine_du_svg.getAttribute( 'id_svg_de_la_base_en_cours' ) , 10 );
        /*
          ce sont les rectangles qui contiennent les informations sur la base
        */
        lst=racine_du_svg.getElementsByTagName( 'rect' );
        let les_tables_ordonnées=[];
        for( let i=0 ; i < lst.length ; i++ ){
            if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) === 'rectangle_de_table'){
                les_tables_ordonnées.push( {"position" : 0 ,"element" : lst[i]} );
            }
        }
        for( let i=0 ; i < les_tables_ordonnées.length ; i++ ){
            let obj1=this.__ig1.__rev1.rev_tm( les_tables_ordonnées[i].element.getAttribute( 'meta_rev_de_la_table' ) );
            if(obj1.__xst === __xsu){
                let rang_de_la_table=0;
                let l01=obj1.__xva.length;
                for( let i=1 ; i < l01 ; i=obj1.__xva[i][12] ){
                    if(obj1.__xva[i][1] === 'meta' && obj1.__xva[i][2] === 'f'){
                        for( let j=i + 1 ; j < l01 ; j=obj1.__xva[j][12] ){
                            if(obj1.__xva[j][1] === 'rang_de_la_table'
                                   && obj1.__xva[j][2] === 'f'
                                   && obj1.__xva[j][8] === 1
                                   && obj1.__xva[j + 1][2] === 'c'
                            ){
                                rang_de_la_table=parseInt( obj1.__xva[j + 1][1] , 10 );
                            }
                        }
                    }
                }
                les_tables_ordonnées[i].position=rang_de_la_table;
            }
        }
        if(les_tables_ordonnées.length > 0){
            les_tables_ordonnées.sort( ( a , b ) => {
                    if(a.position < b.position){
                        return -1;
                    }else if(a.position > b.position){
                        return 1;
                    }
                    return 0;
                } );
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) === 'rectangle_de_base'){
                    let meta_base=this.#corrige_meta_base( lst[i].getAttribute( 'donnees_rev_meta_de_la_base' ) , {} );
                    t+=meta_base.texte;
                }
            }
            for( let i=0 ; i < les_tables_ordonnées.length ; i++ ){
                t+=this.#creer_definition_table_en_rev( les_tables_ordonnées[i].element , null , null );
            }
            for( let i=0 ; i < lst.length ; i++ ){
                if(lst[i].getAttribute( 'type_element' ) && lst[i].getAttribute( 'type_element' ) === 'rectangle_d_index'){
                    let obji=this.#creer_definition_index_en_rev( lst[i] );
                    if(obji.__xst !== __xsu){
                        return({"__xst" : __xer ,"__xme" : obji.__xme});
                    }
                    t+=obji.__xva;
                }
            }
            return({"__xst" : __xsu ,"__xva" : t});
        }else{
            return({"__xst" : __xer ,"__xva" : t});
        }
    }
    /*
      =============================================================================================================
    */
    sauvegarder_la_base( mat , d ){
        let id_bdd_de_la_base=0;
        var l01=mat.length;
        for( let i=1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'id_bdd_de_la_base' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(id_bdd_de_la_base > 0){
            this.#id_bdd_de_la_base_en_cours=id_bdd_de_la_base;
            this.__ig1.supprimer_les_messages();
            let obj=this.#creer_rev_de_la_base_a_partir_de_svg( this.#id_bdd_de_la_base_en_cours );
            if(obj.__xst === __xsu){
                let objrev=this.__ig1.__rev1.rev_tm( obj.__xva );
                if(objrev.__xst === __xsu){
                    /* let obj_tableau_des_dependances=this.#construire_tableau_dependances( objrev.__xva , this.#id_bdd_de_la_base_en_cours ); */
                    var obj2=this.__ig1.__rev1.matrice_vers_source_rev1( objrev.__xva , 0 , true , 1 );
                    if(obj2.__xst === __xsu){
                        let a_envoyer={
                             /*  */
                            "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(enregistrer_le_modele_de_la_base(chi_id_basedd(' + id_bdd_de_la_base + ')))))' ,
                            "__xva" : {
                                 /*  */
                                "id_bdd_de_la_base" : this.#id_bdd_de_la_base_en_cours ,
                                "source_rev_de_la_base" : obj2.__xva
                            }
                        };
                        /*
                          "tableau_des_dependances" : obj_tableau_des_dependances.__xva
                        */
                        this.__ig1.envoyer_un_colis_au_worker( a_envoyer );
                        return({"__xst" : __xsu});
                    }
                }
            }
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    #ajouter_table_a_svg( nom_de_la_table , indice_courant , position_de_la_table , meta_rev_de_la_table ){
        /*
          
          conteneur de la table
        */
        var id_svg_conteneur_table=indice_courant;
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
            "type" : 'g' ,
            "id" : indice_courant ,
            "id_parent" : this.#id_svg_de_la_base_en_cours ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'conteneur_de_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_de_la_table" : nom_de_la_table ,
                "decallage_x" : position_de_la_table[0] ,
                "decallage_y" : position_de_la_table[1] ,
                "transform" : 'translate(' + position_de_la_table[0] + ',' + position_de_la_table[1] + ')'
            }
        };
        indice_courant++;
        /*
          
          rectangle de la table
        */
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "data-type" : 'table' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_conteneur_table ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'rectangle_de_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_de_la_table" : nom_de_la_table ,
                "x" : 0 ,
                "y" : 0 ,
                "width" : 20 ,
                "height" : 50 ,
                "style" : "stroke:blue;stroke-width:" + this.#taille_bordure + ";fill:yellow;fill-opacity:0.8;" ,
                "meta_rev_de_la_table" : meta_rev_de_la_table
            }
        };
        let indice_svg_rectangle=indice_courant;
        indice_courant++;
        return({"indice_svg_rectangle" : indice_svg_rectangle ,"indice_courant" : indice_courant ,"id_svg_conteneur_table" : id_svg_conteneur_table});
    }
    /*
      
      =============================================================================================================
      function ajouter_nom_de_table_au_svg
    */
    #ajouter_nom_de_table_au_svg( nom_de_la_table , indice_courant , id_svg_conteneur_table , largeur_de_la_boite , la_table_est_virtuelle=0 , contient_televersement=false ){
        var id_svg_champ_en_cours=indice_courant;
        var id_svg_rectangle_du_nom_de_la_table=0;
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
             /*  */
            "type" : 'g' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_conteneur_table ,
            "proprietes" : {
                 /*  */
                "id" : indice_courant ,
                "type_element" : 'conteneur_de_nom_de_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "decallage_x" : this.#taille_bordure ,
                "decallage_y" : this.#taille_bordure ,
                "transform" : 'translate(' + this.#taille_bordure + ',' + this.#taille_bordure + ')'
            }
        };
        indice_courant++;
        /*
          
          rectangle du nom de la table
          
        */
        id_svg_rectangle_du_nom_de_la_table=indice_courant;
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'rectangle_de_nom_de_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "x" : 0 ,
                "y" : 0 ,
                "width" : 18 ,
                "height" : this.#hauteur_de_boite ,
                "style" : "stroke:white;stroke-width:" + this.#taille_bordure + ";fill:" + (la_table_est_virtuelle === 1 ? ( 'darkorange' ) : ( 'red' )) + ";fill-opacity:1;"
            }
        };
        indice_courant++;
        /* carré rouge 🟥 */
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'deplacement_de_table' ,
                "data-utilite" : 'deplacer_la_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "x" : 2 * this.#taille_bordure ,
                "y" : 2 * this.#taille_bordure ,
                "width" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "height" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "style" : "stroke:black;stroke-width:" + this.#taille_bordure + ";fill:red;fill-opacity:0.2;cursor:move;"
            }
        };
        indice_courant++;
        /* carré bleu 🟦 */
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(modale_gerer_la_table(id_svg_conteneur_table(' + id_svg_conteneur_table + '),id_bdd_de_la_base_en_cours(' + this.#id_bdd_de_la_base_en_cours + '))))';
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'edition_de_table' ,
                "data-utilite" : 'editer_la_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "x" : 2 * this.#taille_bordure + this.#hauteur_de_boite ,
                "y" : 2 * this.#taille_bordure ,
                "width" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "height" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "style" : "stroke:black;stroke-width:" + this.#taille_bordure + ";fill:darkcyan;fill-opacity:1;cursor:pointer;"
            }
        };
        indice_courant++;
        /*
          texte du nom de la table  // ⇱🎯 🟥
        */
        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[indice_courant]={
            "type" : 'text' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "contenu" : nom_de_la_table ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'texte_de_nom_de_table' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_bdd_de_la_base_en_cours" : this.#id_bdd_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "x" : (this.#hauteur_de_boite + 2 * this.#taille_bordure) * 2 ,
                "y" : this.#hauteur_de_boite - 0.3 * this.__ig1.css_dimensions.t_police - this.#taille_bordure ,
                "style" : "fill:white;cursor:context-menu;"
            }
        };
        indice_courant++;
        largeur_de_la_boite=this.#ajuster_largeur_de_boite( largeur_de_la_boite , nom_de_la_table + '🟥' );
        return({
                "largeur_de_la_boite" : largeur_de_la_boite ,
                "id_svg_rectangle_du_nom_de_la_table" : id_svg_rectangle_du_nom_de_la_table ,
                "indice_courant" : indice_courant
            });
    }
    /*
      =============================================================================================================
    */
    #ajouter_champ_a_arbre( nom_du_champ , indice_courant , id_svg_conteneur_table , nom_de_la_table , id_bdd_de_la_base , donnees_rev_du_champ , primary_key , non_nulle , auto_increment , references , a_une_valeur_par_defaut , espece_du_champ , longueur_du_champ , valeur_par_defaut , la_valeur_par_defaut_est_caractere , cht_fonction_init , cht_fonction_tstchp ){
        var id_svg_parent_table=-1;
        var id_svg_parent_champ=-1;
        var nom_parent_table='';
        var nom_parent_champ='';
        var a_des_references=false;
        var id_svg_champ_en_cours=indice_courant;
        var masqué='display:inline;';
        /*
          création de la boite du champ
          conteneur du nom du champ svg_tableaux_des_references_amont_aval
        */
        let genre_du_champ=1;
        if(donnees_rev_du_champ.indexOf( 'genre(1)' ) < 0){
            var obj1=this.__ig1.__rev1.rev_tm( donnees_rev_du_champ );
            if(obj1.__xst === __xsu){
                let mat=obj1.__xva;
                for( let i=1 ; i < mat.length ; i=mat[i][12] ){
                    if(mat[i][1] === 'meta' && mat[i][2] === 'f'){
                        for( let j=i + 1 ; j < mat.length ; j=mat[j][12] ){
                            if(mat[j][1] === 'genre' && mat[j][2] === 'f' && mat[j][8] === 1 && mat[j + 1][2] === 'c'){
                                genre_du_champ=mat[j + 1][1];
                            }
                        }
                    }
                }
            }
        }
        if(donnees_rev_du_champ.indexOf( 'masquer_champ_dans_svg(1)' ) >= 0){
            masqué='display:none;';
        }
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'g' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_conteneur_table ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'conteneur_de_champ' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "nom_du_champ" : nom_du_champ ,
                "decallage_x" : this.#taille_bordure ,
                "decallage_y" : 0 ,
                "transform" : 'translate(0,0)' ,
                "style" : masqué
            }
        };
        indice_courant++;
        /*
          rectangle du nom du champ
          type , primary_key , non_nulle , auto_increment , references
        */
        if(espece_du_champ === ''){
            debugger;
            if(type !== ''){
                if(type.indexOf( '(' ) >= 0){
                    espece_du_champ=type.substr( 0 , type.indexOf( '(' ) ).toUpperCase();
                    longueur_du_champ=type.substr( type.indexOf( '(' ) ).replace( /\(/ , '' ).replace( /\)/ , '' );
                }else{
                    espece_du_champ=type.toUpperCase();
                    longueur_du_champ='';
                }
            }else{
                debugger;
            }
        }
        let couleur_stroke='gold';
        let couleur_fill='pink';
        if(genre_du_champ === 1){
            couleur_stroke='navy';
            couleur_fill='red';
            /* console.log('genre_du_champ=',genre_du_champ); */
        }
        var indice_du_champ=indice_courant;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'rectangle_de_champ' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "nom_du_champ" : nom_du_champ ,
                "x" : 0 ,
                "y" : 0 ,
                "width" : 18 ,
                "height" : this.#hauteur_de_boite ,
                "style" : "stroke:" + couleur_stroke + ";stroke-width:" + this.#taille_bordure + ";fill:" + couleur_fill + ";fill-opacity:0.2;" ,
                "donnees_rev_du_champ" : donnees_rev_du_champ ,
                "espece_du_champ" : espece_du_champ.toUpperCase() ,
                "longueur_du_champ" : longueur_du_champ ,
                "primary_key" : primary_key ,
                "non_nulle" : non_nulle ,
                "auto_increment" : auto_increment ,
                "references" : references ,
                "a_une_valeur_par_defaut" : a_une_valeur_par_defaut ,
                "valeur_par_defaut" : valeur_par_defaut ,
                "la_valeur_par_defaut_est_caractere" : la_valeur_par_defaut_est_caractere ,
                "cht_fonction_init" : cht_fonction_init ,
                "cht_fonction_tstchp" : cht_fonction_tstchp
            }
        };
        indice_courant++;
        /*
          let cmd='';
          cmd+='m1(n1(' + this.moi + '),f1(modale_modifier_le_champ(';
          cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
          cmd+=' id_svg_champ_en_cours(' + id_svg_champ_en_cours + ')';
          cmd+=' nom_du_champ(\'' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
          cmd+=' nom_de_la_table(\'' + nom_de_la_table + '\') ';
          cmd+=')))';
        */
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'selection_du_champ' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_du_champ" : nom_du_champ ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "x" : 2 * this.#taille_bordure ,
                "y" : 2 * this.#taille_bordure ,
                "width" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "height" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "style" : "stroke:black;stroke-width:" + this.#taille_bordure + ";fill:yellow;fill-opacity:0.2;cursor:pointer;"
            }
        };
        indice_courant++;
        var objrev=null;
        var tabrev=[];
        var couleur_nom_de_champ='navy';
        if(primary_key === 1){
            couleur_nom_de_champ='red';
        }
        let contenu='';
        contenu+='' + nom_du_champ;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'text' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "contenu" : /* carré jaune */contenu ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'texte_de_champ' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "nom_du_champ" : nom_du_champ ,
                "x" : this.#hauteur_de_boite + 2 * this.#taille_bordure + this.__ig1.css_dimensions.t_police * 1.8 ,
                "y" : this.#hauteur_de_boite - 0.3 * this.__ig1.css_dimensions.t_police - this.#taille_bordure ,
                "style" : "fill:" + couleur_nom_de_champ + ";"
            }
        };
        indice_courant++;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'text' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_champ_en_cours ,
            "contenu" : /* carré jaune */genre_du_champ ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'genre_de_champ' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "id_svg_champ_en_cours" : id_svg_champ_en_cours ,
                "nom_de_la_table" : nom_de_la_table ,
                "nom_du_champ" : nom_du_champ ,
                "x" : this.#hauteur_de_boite + 2 * this.#taille_bordure ,
                "y" : this.#hauteur_de_boite - 0.3 * this.__ig1.css_dimensions.t_police - this.#taille_bordure ,
                "style" : "fill:" + couleur_nom_de_champ + ";font-size: smaller;"
            }
        };
        indice_courant++;
        if(references !== ''){
            var tt=references.split( ',' );
            nom_parent_table=tt[0];
            nom_parent_champ=tt[1];
            for(let i in this.#arbre[id_bdd_de_la_base].arbre_svg){
                if(this.#arbre[id_bdd_de_la_base].arbre_svg[i]
                       && this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.type_element === 'conteneur_de_table'
                       && this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.nom_de_la_table === nom_parent_table
                ){
                    id_svg_parent_table=parseInt( i , 0 );
                }
                if(this.#arbre[id_bdd_de_la_base].arbre_svg[i]
                       && this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.type_element === 'conteneur_de_champ'
                       && this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.nom_du_champ === nom_parent_champ
                ){
                    id_svg_parent_champ=parseInt( i , 10 );
                    /*
                      le nom du champ vient toujours après le nom de la table
                    */
                    break;
                }
            }
        }
        return({"indice_du_champ" : indice_du_champ ,"id_svg_champ_en_cours" : id_svg_champ_en_cours ,"indice_courant" : indice_courant});
    }
    /*
      =============================================================================================================
      function ajouter_index_a_table
    */
    #ajouter_index_a_table( id_bdd_de_la_base , indice_courant , nom_de_l_index , id_svg_conteneur_table , nom_de_la_table , donnees_rev_de_l_index , champs , unique ){
        let id_svg_de_l_index=indice_courant;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'g' ,
            "id" : id_svg_de_l_index ,
            "id_parent" : id_svg_conteneur_table ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'conteneur_d_index' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_de_la_table_pour_l_index" : nom_de_la_table ,
                "decallage_x" : 0 ,
                "decallage_y" : 0 ,
                "transform" : 'translate(0,0)'
            }
        };
        indice_courant++;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_de_l_index ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'rectangle_d_index' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_de_la_table_pour_l_index" : nom_de_la_table ,
                "nom_de_l_index" : nom_de_l_index ,
                "donnees_rev_de_l_index" : donnees_rev_de_l_index ,
                "champs" : champs ,
                "unique" : unique ,
                "x" : 0 ,
                "y" : 0 ,
                "width" : 18 ,
                "height" : this.#hauteur_de_boite ,
                "style" : "stroke:green;stroke-width:" + this.#taille_bordure + ";fill:green;fill-opacity:0.2;"
            }
        };
        indice_courant++;
        /*
          let cmd='';
          cmd+='m1(n1(' + this.moi + '),f1(modale_modifier_l_index(';
          cmd+=' id_svg_conteneur_table(' + id_svg_conteneur_table + ')';
          cmd+=' nom_de_l_index(\'' + nom_de_l_index.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
          cmd+=' id_svg_conteneur_d_index(' + id_svg_de_l_index + ')';
          cmd+=')))"';
        */
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'rect' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_de_l_index ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'selection_d_index' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_de_la_table_pour_l_index" : nom_de_la_table ,
                "id_svg_conteneur_d_index" : id_svg_de_l_index ,
                "nom_de_l_index" : nom_de_l_index ,
                "donnees_rev_de_l_index" : donnees_rev_de_l_index ,
                "champs" : champs ,
                "unique" : unique ,
                "x" : 2 * this.#taille_bordure ,
                "y" : 2 * this.#taille_bordure ,
                "width" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "height" : this.#hauteur_de_boite - 4 * this.#taille_bordure ,
                "style" : "stroke:black;stroke-width:" + this.#taille_bordure + ";fill:green;fill-opacity:0.2;cursor:pointer;"
            }
        };
        indice_courant++;
        /*
        */
        /* carré vert */
        let contenu=nom_de_l_index;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
            "type" : 'text' ,
            "id" : indice_courant ,
            "id_parent" : id_svg_de_l_index ,
            "contenu" : contenu ,
            "proprietes" : {
                "id" : indice_courant ,
                "type_element" : 'texte_d_index' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "id_svg_conteneur_table" : id_svg_conteneur_table ,
                "nom_de_la_table_pour_l_index" : nom_de_la_table ,
                "x" : this.#taille_bordure + this.#hauteur_de_boite + 2 * this.#taille_bordure ,
                "y" : this.#hauteur_de_boite - 0.3 * this.__ig1.css_dimensions.t_police - this.#taille_bordure ,
                "style" : "fill:green;"
            }
        };
        indice_courant++;
        return({"indice_courant" : indice_courant});
    }
    /*
      =============================================================================================================
      function ajouter_table_et_index_a_arbre
    */
    #ajouter_table_et_index_a_arbre( tab , id_tab_table_en_cours , indice_courant , id_bdd_de_la_base , nom_de_la_table_a_utiliser=null ){
        var l01=tab.length;
        var id_svg_champ_en_cours=0;
        var nom_de_la_table='';
        var id_svg_conteneur_table=0;
        var position_gauche_de_la_table=0;
        var position_haut_de_la_table=0;
        var largeur_de_la_boite=1;
        var nom_du_champ='';
        var indice_du_champ=0;
        var i=0;
        var j=0;
        var k=0;
        var l=0;
        var indice_matr=id_tab_table_en_cours;
        let table_permet_la_gestion_de='';
        /*
          =====================================================================================================
          début rechercher le nom de la table pour créer le conteneur et la boite
          =====================================================================================================
        */
        for( i=id_tab_table_en_cours + 1 ; i < l01 && tab[i][3] > tab[id_tab_table_en_cours][3] ; i++ ){
            if(tab[i][7] === id_tab_table_en_cours){
                if('nom_de_la_table' === tab[i][1]){
                    if(nom_de_la_table_a_utiliser !== null){
                        nom_de_la_table=nom_de_la_table_a_utiliser;
                    }else{
                        nom_de_la_table=tab[i + 1][1];
                    }
                    id_svg_conteneur_table=indice_courant;
                    var position_de_la_table=[0,0];
                    /*
                      
                      =============================================================================
                      recherche des meta
                      =============================================================================
                    */
                    var meta_de_la_table='';
                    var tt=[0,0];
                    let est_table_virtuelle=0;
                    let contient_televersement=false;
                    /*#
                      if(nom_de_la_table==='rpps_fts'){
                          debugger
                      }
                    */
                    for( l=indice_matr + 1 ; l < l01 ; l=tab[l][12] ){
                        if(tab[l][1] === 'meta' && tab[l][2] === 'f'){
                            var objxx=this.__ig1.__rev1.matrice_vers_source_rev1( tab , tab[l][7] , false , l , 0 , [] , null , true );
                            if(objxx.__xst === __xsu){
                                let obj_meta_de_la_table=this.#corrige_meta_table( objxx.__xva , {"nom_de_la_table" : nom_de_la_table} , nom_de_la_table );
                                table_permet_la_gestion_de=obj_meta_de_la_table.permet_la_gestion_de;
                                meta_de_la_table=obj_meta_de_la_table.texte;
                                est_table_virtuelle=meta_de_la_table.indexOf( 'est_table_virtuelle(1)' ) >= 0 ? ( 1 ) : ( 0 );
                                contient_televersement=meta_de_la_table.indexOf( 'contient_televersement(\'1\')' ) >= 0;
                                tt[0]=obj_meta_de_la_table.decallage_x;
                                tt[1]=obj_meta_de_la_table.decallage_y;
                            }else{
                                debugger;
                            }
                        }
                    }
                    var a=this.#ajouter_table_a_svg( nom_de_la_table , indice_courant , tt , meta_de_la_table );
                    indice_courant=a.indice_courant;
                    id_svg_conteneur_table=a.id_svg_conteneur_table;
                    position_gauche_de_la_table=parseFloat( tt[0] );
                    position_haut_de_la_table=parseFloat( tt[1] );
                    id_svg_champ_en_cours=indice_courant;
                    var a=this.#ajouter_nom_de_table_au_svg( nom_de_la_table , indice_courant , id_svg_conteneur_table , largeur_de_la_boite , est_table_virtuelle , contient_televersement );
                    indice_courant=a.indice_courant;
                    largeur_de_la_boite=a.largeur_de_la_boite;
                }
            }
        }
        /*
          
          =====================================================================================================
          ajout des champs
          =====================================================================================================
          
          on met les champs de la table 
        */
        for( let k=this.tableau_des_bases_tables_champs.length - 1 ; k >= 0 ; k-- ){
            if(this.tableau_des_bases_tables_champs[k][0] === id_bdd_de_la_base
                   && this.tableau_des_bases_tables_champs[k][1] === nom_de_la_table
            ){
                this.tableau_des_bases_tables_champs.splice( k , 1 );
            }
        }
        for( let k=id_tab_table_en_cours + 1 ; k < l01 ; k=tab[k][12] ){
            if(tab[k][1] === 'champs' && tab[k][2] === 'f'){
                for( l=k + 1 ; l < l01 ; l=tab[l][12] ){
                    if(tab[l][1] === 'champ' && tab[l][2] === 'f'){
                        for( var m=l + 1 ; m < l01 ; m=tab[m][12] ){
                            if(tab[m][1] === 'nom_du_champ'){
                                /* debugger */
                                var donnees_rev_du_champ='meta()';
                                var nom_du_champ='';
                                var type='';
                                var primary_key=0;
                                var non_nulle=0;
                                var auto_increment=0;
                                var references='';
                                var a_une_valeur_par_defaut=0;
                                var espece_du_champ='';
                                var longueur_du_champ='';
                                var la_valeur_par_defaut_est_caractere=0;
                                var valeur_par_defaut='';
                                var cht_fonction_init='';
                                var cht_fonction_tstchp='';
                                let valeurs_en_dehors_de_meta=false;
                                let indice_meta=0;
                                let genre_du_champ=1;
                                for( let n=l + 1 ; n < l01 ; n=tab[n][12] ){
                                    if(tab[n][2] === 'f' && tab[n][1] === 'nom_du_champ' && tab[n][8] === 1){
                                        nom_du_champ=tab[n + 1][1];
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'type' && tab[n][8] === 1){
                                        type=tab[n + 1][1];
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'espece_du_champ' && tab[n][8] === 1){
                                        espece_du_champ=tab[n + 1][1].toUpperCase();
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'longueur_du_champ'){
                                        /*#
                                        
                                          if(nom_du_champ === 'fld_lng_morceau_complet_modele'){
                                              debugger
                                          }
                                        */
                                        if(tab[n][8] === 1 && tab[n + 1][2] === 'c'){
                                            longueur_du_champ=tab[n + 1][1];
                                        }else if(tab[n][8] === 2 && tab[n + 1][2] === 'c' && tab[n + 2][2] === 'c'){
                                            longueur_du_champ=tab[n + 1][1] + ',' + tab[n + 2][1];
                                        }else{
                                            debugger;
                                        }
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'primary_key'){
                                        primary_key=1;
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'non_nulle'){
                                        non_nulle=1;
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'auto_increment'){
                                        auto_increment=1;
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'references' && tab[n][8] === 2){
                                        references=tab[n + 1][1] + ',' + tab[n + 2][1];
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'a_une_valeur_par_defaut' && tab[n][8] === 1){
                                        a_une_valeur_par_defaut=tab[n + 1][1];
                                        valeurs_en_dehors_de_meta=true;
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'la_valeur_par_defaut_est_caractere' && tab[n][8] === 1){
                                        la_valeur_par_defaut_est_caractere=tab[n + 1][1];
                                        valeurs_en_dehors_de_meta=true;
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'valeur_par_defaut' && tab[n][8] === 1){
                                        valeur_par_defaut=tab[n + 1][1];
                                        valeurs_en_dehors_de_meta=true;
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'cht_fonction_init' && tab[n][8] === 1){
                                        cht_fonction_init=tab[n + 1][1];
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'cht_fonction_tstchp' && tab[n][8] === 1){
                                        cht_fonction_tstchp=tab[n + 1][1];
                                    }else if(tab[n][2] === 'f' && tab[n][1] === 'meta'){
                                        indice_meta=n;
                                    }else{
                                        console.log( '%c ' + tab[n][1] + ' non pris en compte ' , 'background:red;color:yellow;' );
                                    }
                                }
                                if(espece_du_champ === ''){
                                    if(type !== ''){
                                        if(type.indexOf( '(' ) >= 0){
                                            espece_du_champ=type.substr( 0 , type.indexOf( '(' ) ).toUpperCase();
                                            longueur_du_champ=type.substr( type.indexOf( '(' ) ).replace( /\(/g , '' ).replace( /\)/g , '' );
                                        }else{
                                            espece_du_champ=type.toUpperCase();
                                            longueur_du_champ='';
                                        }
                                    }else{
                                        debugger;
                                    }
                                }
                                if(longueur_du_champ === ''){
                                    if(type.indexOf( '(' ) >= 0){
                                        longueur_du_champ=type.substr( type.indexOf( '(' ) ).replace( /\(/g , '' ).replace( /\)/g , '' );
                                    }
                                }
                                if(indice_meta > 0){
                                    var obj1=this.__ig1.__rev1.matrice_vers_source_rev1( tab , tab[indice_meta][7] , false , indice_meta , 0 , [] , null , true );
                                    if(obj1.__xst === __xsu){
                                        donnees_rev_du_champ=obj1.__xva;
                                        donnees_rev_du_champ=donnees_rev_du_champ.substr( 0 , donnees_rev_du_champ.length - 1 ) + ',espece_du_champ(' + espece_du_champ + '))';
                                    }else{
                                        return({"__xst" : __xer ,"__xme" : 'problème sur les données du champ "' + nom_du_champ + '"'});
                                    }
                                    for( let n=indice_meta + 1 ; n < l01 ; n=tab[n][12] ){
                                        if(tab[n][1] === 'genre' && tab[n][2] === 'f' && tab[n][8] === 1 && tab[n + 1][2] === 'c'){
                                            let genre=parseInt( tab[n + 1][1] , 10 );
                                            if(genre === 2){
                                                this.tableau_des_bases_tables_champs.push( [id_bdd_de_la_base,nom_de_la_table,nom_du_champ] );
                                            }
                                        }
                                    }
                                }
                                let obj_donnees_rev_du_champ=this.#corrige_meta_champ( donnees_rev_du_champ , {} , nom_du_champ , table_permet_la_gestion_de );
                                if(obj_donnees_rev_du_champ.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : '#corrige_meta_champ ' + this.__ig1.nl2()});
                                }
                                donnees_rev_du_champ=obj_donnees_rev_du_champ.texte;
                                if(valeurs_en_dehors_de_meta === false){
                                    a_une_valeur_par_defaut=obj_donnees_rev_du_champ.a_une_valeur_par_defaut;
                                    valeur_par_defaut=obj_donnees_rev_du_champ.valeur_par_defaut;
                                    la_valeur_par_defaut_est_caractere=obj_donnees_rev_du_champ.la_valeur_par_defaut_est_caractere;
                                }
                                /* debugger */
                                /*
                                  on recherche le nom du champ pour créer le conteneur et le cadre
                                */
                                var a=this.#ajouter_champ_a_arbre( /*  */ nom_du_champ , indice_courant , id_svg_conteneur_table , nom_de_la_table , id_bdd_de_la_base , donnees_rev_du_champ , primary_key , non_nulle , auto_increment , references , a_une_valeur_par_defaut , espece_du_champ , longueur_du_champ , valeur_par_defaut , la_valeur_par_defaut_est_caractere , cht_fonction_init , cht_fonction_tstchp );
                                id_svg_champ_en_cours=a.id_svg_champ_en_cours;
                                indice_du_champ=a.indice_du_champ;
                                indice_courant=a.indice_courant;
                                break;
                            }
                        }
                    }
                }
            }
        }
        /*
          
          fin du create table
          on a un nom de table : nom_de_la_table
          on recherche les index qui pointent sur la table en cours
        */
        for( i=1 ; i < l01 ; i=tab[i][12] ){
            if(tab[i][1] === 'ajouter_index' && tab[i][2] === 'f'){
                for( let j=i + 1 ; j < l01 ; j=tab[j][12] ){
                    if(tab[j][7] === i && tab[j][1] === 'nom_de_la_table_pour_l_index' && tab[j + 1][1] === nom_de_la_table){
                        /*
                          on a trouvé un index qui pointe sur cette table
                          on analyse à partir de i+1
                        */
                        var donnees_rev_de_l_index='';
                        var nom_de_la_table_pour_l_index='';
                        var nom_de_l_index='';
                        var champs_de_l_index='';
                        var unique=0;
                        let indice_meta=0;
                        for( let k=i + 1 ; k < l01 ; k=tab[k][12] ){
                            if('nom_de_l_index' === tab[k][1]){
                                nom_de_l_index=tab[k + 1][1];
                                /*
                                  création de la boite de l'index
                                */
                                /* largeur_de_la_boite=this.#ajuster_largeur_de_boite( largeur_de_la_boite , nom_de_l_index ); */
                                /*
                                  
                                  conteneur du nom de l'index
                                */
                            }else if('nom_de_la_table_pour_l_index' === tab[k][1]){
                                nom_de_la_table_pour_l_index=tab[k + 1][1];
                            }else if('unique' === tab[k][1]){
                                unique=1;
                            }else if('champs' === tab[k][1]){
                                for( let l=k + 1 ; l < l01 ; l=tab[l][12] ){
                                    if(champs_de_l_index !== ''){
                                        champs_de_l_index+=',';
                                    }
                                    if(tab[l][2] === 'c'){
                                        champs_de_l_index+='\'' + tab[l][1].replace( /\\/ , '\\\\' ).replace( /\'/ , '\\\'' ) + '\'';
                                    }else if(tab[l][2] === 'f' && tab[l][1] === 'null_est_unique' && tab[l + 1][2] === 'c' && tab[l][8] === 1){
                                        champs_de_l_index+='null_est_unique(\'' + tab[l + 1][1].replace( /\\/ , '\\\\' ).replace( /\'/ , '\\\'' ) + '\')';
                                    }else{
                                        debugger;
                                        return({"__xst" : __xer ,"__xme" : 'erreur lecture de l\'index pour "' + nom_de_la_table + '"'});
                                    }
                                }
                            }else if('meta' === tab[k][1]){
                                indice_meta=k;
                            }
                        }
                        if(indice_meta > 0){
                            var obj1=this.__ig1.__rev1.matrice_vers_source_rev1( tab , tab[indice_meta][7] , false , indice_meta , 0 , [] , null , true );
                            if(obj1.__xst === __xsu){
                                donnees_rev_de_l_index=obj1.__xva;
                                donnees_rev_de_l_index=this.#corrige_meta_index( donnees_rev_de_l_index , {} , nom_de_l_index );
                                donnees_rev_de_l_index=donnees_rev_de_l_index.texte;
                            }else{
                                return({"__xst" : __xer ,"__xme" : 'problème sur les données de l\'index "' + nom_de_l_index + '"'});
                            }
                        }
                        id_svg_champ_en_cours=indice_courant;
                        var a=this.#ajouter_index_a_table( id_bdd_de_la_base , indice_courant , nom_de_l_index , id_svg_conteneur_table , nom_de_la_table , donnees_rev_de_l_index , champs_de_l_index , unique );
                        indice_courant=a.indice_courant;
                        break;
                    }
                }
            }
        }
        return({"__xst" : __xsu ,"indice_courant" : indice_courant ,"id_svg_conteneur_table" : id_svg_conteneur_table});
    }
    /*
      =============================================================================================================
    */
    #modifier_les_references_des_liens( id_bdd_de_la_base ){
        /*
          
          il faut mettre à jour les liens ici           
          car une table mère peut être déclarée après une table fille
          
          
          this.#svg_tableaux_des_references_amont_aval
          this.#arbre[id_bdd_de_la_base].arbre_svg[indice_svg_courant]={type:'path',
          
          parent_nom_table:nom_parent_table,
          parent_nom_champ:nom_parent_champ,
          
        */
        /*
          rechercher rectangle_de_champ
        */
        /*
          raz des éléments existants
        */
        this.#svg_tableaux_des_references_amont_aval[id_bdd_de_la_base]=[];
        let indice_courant=0;
        for(let i in this.#arbre[id_bdd_de_la_base].arbre_svg){
            if(this.#arbre[id_bdd_de_la_base].arbre_svg[i]
                   && (this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.type_element === "conteneur_reference_croisée"
                       || this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.type_element === "reference_croisée")
            ){
                this.#arbre[id_bdd_de_la_base].arbre_svg[i]=null;
            }
            indice_courant=i;
        }
        if(true){
            /* var indice_courant=this.#recuperer_prochain_id_svg(); */
            indice_courant++;
            for(let i in this.#arbre[id_bdd_de_la_base].arbre_svg){
                if(this.#arbre[id_bdd_de_la_base].arbre_svg[i]
                       && this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.type_element === "rectangle_de_champ"
                ){
                    if(this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.references !== ''){
                        /*
                          on a trouve un champ enfant qui a une référence
                        */
                        let indice_du_champ=i;
                        var tt=this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.references.split( ',' );
                        var nom_table_mere=tt[0];
                        var nom_champ_pere=tt[1];
                        let id_svg_enfant_table=this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.id_svg_conteneur_table;
                        let id_svg_enfant_champ=this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.id_svg_champ_en_cours;
                        let nom_enfant_table=this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.nom_de_la_table;
                        let nom_enfant_champ=this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.nom_du_champ;
                        let non_nulle=parseInt( this.#arbre[id_bdd_de_la_base].arbre_svg[i].proprietes.non_nulle , 10 );
                        for(let j in this.#arbre[id_bdd_de_la_base].arbre_svg){
                            if(this.#arbre[id_bdd_de_la_base].arbre_svg[j]
                                   && this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.type_element === "rectangle_de_champ"
                            ){
                                if(this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.nom_de_la_table === nom_table_mere
                                       && this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.nom_du_champ === nom_champ_pere
                                ){
                                    let id_svg_parent_table=this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.id_svg_conteneur_table;
                                    let id_svg_parent_champ=this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.id_svg_champ_en_cours;
                                    let nom_parent_table=this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.nom_de_la_table;
                                    let nom_parent_champ=this.#arbre[id_bdd_de_la_base].arbre_svg[j].proprietes.nom_du_champ;
                                    let refe_enfant_droite=this.#arbre[id_bdd_de_la_base].arbre_svg[indice_du_champ].proprietes.donnees_rev_du_champ.indexOf( 'refe_enfant_droite(1)' ) >= 0 ? ( 1 ) : ( 0 );
                                    let refe_parent_gauche=this.#arbre[id_bdd_de_la_base].arbre_svg[indice_du_champ].proprietes.donnees_rev_du_champ.indexOf( 'refe_parent_gauche(1)' ) >= 0 ? ( 1 ) : ( 0 );
                                    /* debugger */
                                    this.#svg_tableaux_des_references_amont_aval[id_bdd_de_la_base].push( {
                                            "id_bdd_de_la_base_en_cours" : id_bdd_de_la_base ,
                                            "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                                            "id_svg_parent_table" : id_svg_parent_table ,
                                            "id_svg_parent_champ" : id_svg_parent_champ ,
                                            "id_svg_enfant_table" : id_svg_enfant_table ,
                                            "id_svg_enfant_champ" : id_svg_enfant_champ ,
                                            "nom_enfant_table" : nom_enfant_table ,
                                            "nom_enfant_champ" : nom_enfant_champ ,
                                            "nom_parent_table" : nom_parent_table ,
                                            "nom_parent_champ" : nom_parent_champ ,
                                            "id_du_path" : indice_courant ,
                                            "p1" : [50,50] ,
                                            "p2" : [0,0] ,
                                            "refe_enfant_droite" : refe_enfant_droite ,
                                            "refe_parent_gauche" : refe_parent_gauche
                                        } );
                                    var d='M 50 50 C 20 50 30 0 0 0';
                                    var couleur_du_lien='stroke:brown;stroke-opacity:0.6;';
                                    if(nom_parent_table === 'tbl_grandeurs'){
                                        let couleur_lien=this.couleur_des_liens_grandeur;
                                        if(this.option_bouton_masquer_liens_grandeur === true){
                                            couleur_lien='transparent';
                                        }
                                        if(non_nulle === 0){
                                            couleur_du_lien='stroke:' + couleur_lien + ';stroke-opacity:0.3;';
                                        }else{
                                            couleur_du_lien='stroke:' + couleur_lien + ';stroke-opacity:0.6;';
                                        }
                                    }else{
                                        if(non_nulle === 0){
                                            couleur_du_lien='stroke:coral;stroke-opacity:0.6;';
                                        }
                                    }
                                    /*
                                      le parent d'un lien appartient à la base et non pas à id_svg_champ_en_cours
                                    */
                                    let opacite=0.6;
                                    if(nom_parent_table === 'tbl_grandeurs'){
                                        opacite=0.3;
                                    }
                                    this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
                                        "type" : 'g' ,
                                        "id" : indice_courant ,
                                        "id_parent" : this.#id_svg_de_la_base_en_cours ,
                                        "proprietes" : {
                                            "id" : indice_courant ,
                                            "type_element" : 'conteneur_reference_croisée' ,
                                            "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                                            "id_svg_parent_table" : id_svg_parent_table ,
                                            "id_svg_parent_champ" : id_svg_parent_champ ,
                                            "id_svg_enfant_table" : id_svg_enfant_table ,
                                            "id_svg_enfant_champ" : id_svg_enfant_champ ,
                                            "nom_parent_table" : nom_parent_table ,
                                            "nom_parent_champ" : nom_parent_champ ,
                                            "style" : '' + couleur_du_lien + ';stroke-width:' + (this.#taille_bordure * 3) + ';fill:transparent;stroke-linejoin:round;stroke-linecap:round;'
                                        }
                                    };
                                    indice_courant++;
                                    this.#arbre[id_bdd_de_la_base].arbre_svg[indice_courant]={
                                        "type" : 'path' ,
                                        "id" : indice_courant ,
                                        "id_parent" : indice_courant - 1 ,
                                        "proprietes" : {
                                            "id" : indice_courant ,
                                            "d" : d ,
                                            "type_element" : 'reference_croisée' ,
                                            "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                                            "id_svg_parent_table" : id_svg_parent_table ,
                                            "id_svg_parent_champ" : id_svg_parent_champ ,
                                            "id_svg_enfant_table" : id_svg_enfant_table ,
                                            "id_svg_enfant_champ" : id_svg_enfant_champ ,
                                            "nom_parent_table" : nom_parent_table ,
                                            "nom_parent_champ" : nom_parent_champ ,
                                            "style" : '' + couleur_du_lien + ';stroke-width:' + (this.#taille_bordure * 3) + ';fill:transparent;;stroke-linejoin:round;stroke-linecap:round;'
                                        }
                                    };
                                    indice_courant++;
                                    break;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    /*
      =============================================================================================================
    */
    déselectionner_une_base( mat , d ){
        let id_bdd_de_la_base=0;
        let lmat=mat.length;
        for( let i=d + 1 ; i < lmat ; i=mat[i][12] ){
            if('id_bdd_de_la_base' === mat[i][1] && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#arbre[id_bdd_de_la_base].arbre_svg=[];
        this.#dessiner_le_svg();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    selectionner_une_base( mat , d ){
        let id_bdd_de_la_base=0;
        let lmat=mat.length;
        for( let i=d + 1 ; i < lmat ; i=mat[i][12] ){
            if('id_bdd_de_la_base' === mat[i][1] && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd_de_la_base=parseInt( mat[i + 1][1] , 10 );
            }
        }
        let arbre_charge=false;
        for(let i in this.#arbre){
            arbre_charge=true;
        }
        /*#
          if(arbre_charge === false){
              console.log( "%cl'arbre n'est pas chargé" , "background:red;" );
          }else{
              console.log( "%cl'arbre est chargé" , "background:lightgreen;" );
          }
        */
        if(arbre_charge === false){
            return({"__xst" : __xsu});
        }
        var indice_svg_courant=0;
        for(let i in this.#arbre){
            if(this.#arbre[i].arbre_svg.length > 0){
                if(indice_svg_courant < this.#arbre[i].arbre_svg.length){
                    indice_svg_courant=this.#arbre[i].arbre_svg.length;
                }
            }
        }
        /* console.log( 'indice_svg_courant=' + indice_svg_courant , mat , this.#arbre ); */
        var id_svg_conteneur_table=0;
        var id_tab_table_en_cours=0;
        var id_svg_rectangle_base_en_cours=0;
        this.#id_bdd_de_la_base_en_cours=id_bdd_de_la_base;
        document.getElementById( 'vv_bouton_reecrire_general' ).style.visibility='visible';
        document.getElementById( 'vv_bouton_reecrire_general' ).innerHTML='réécrire ' + this.#id_bdd_de_la_base_en_cours;
        document.getElementById( 'vv_bouton_sauver_general' ).style.visibility='visible';
        document.getElementById( 'vv_bouton_sauver_general' ).innerHTML='sauver ' + this.#id_bdd_de_la_base_en_cours;
        document.getElementById( 'vv_bouton_editer_general' ).style.visibility='visible';
        document.getElementById( 'vv_bouton_editer_general' ).innerHTML='editer ' + this.#id_bdd_de_la_base_en_cours;
        document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).style.visibility='visible';
        document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).innerHTML='masquer grandeur ' + this.#id_bdd_de_la_base_en_cours;
        this.#svg_tableaux_des_references_amont_aval[id_bdd_de_la_base]=[];
        this.#id_svg_de_la_base_en_cours=indice_svg_courant;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_svg_courant]={
            "type" : 'g' ,
            "id" : this.#id_svg_de_la_base_en_cours ,
            "id_parent" : -1 ,
            "proprietes" : {
                "type_element" : 'conteneur_de_base' ,
                "id_bdd_de_la_base_en_cours" : id_bdd_de_la_base ,
                "id" : indice_svg_courant ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "transform" : 'translate(0,0)' ,
                "decallage_x" : 0 ,
                "decallage_y" : 0
            }
        };
        indice_svg_courant++;
        id_svg_rectangle_base_en_cours=indice_svg_courant;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_svg_courant]={
            "type" : 'rect' ,
            "id" : indice_svg_courant ,
            "id_parent" : this.#id_svg_de_la_base_en_cours ,
            "proprietes" : {
                "type_element" : 'rectangle_de_base' ,
                "id_bdd_de_la_base_en_cours" : id_bdd_de_la_base ,
                "id" : indice_svg_courant ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "x" : 0 ,
                "y" : 0 ,
                "width" : 120 ,
                "height" : 120 ,
                "style" : "stroke:red;stroke-width:" + this.#taille_bordure + ";fill:yellow;fill-opacity:0.2;"
            }
        };
        indice_svg_courant++;
        var id_conteneur_texte_base=indice_svg_courant;
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_svg_courant]={
            "type" : 'g' ,
            "id" : indice_svg_courant ,
            "id_parent" : this.#id_svg_de_la_base_en_cours ,
            "proprietes" : {
                "type_element" : 'conteneur_du_texte_de_la_base' ,
                "id" : indice_svg_courant ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "transform" : 'translate(0,0)'
            }
        };
        indice_svg_courant++;
        let contenu='';
        contenu+='<tspan type_element="edition_de_la_base" id_bdd_de_la_base="' + id_bdd_de_la_base + '" style="fill:blue;cursor:pointer;">base(' + id_bdd_de_la_base + ')</tspan>';
        contenu+='<tspan type_element="sauvegarde_de_la_base" data-commentaire="voir la méthode sauvegarder_la_base" id_bdd_de_la_base="' + id_bdd_de_la_base + '"  style="fill:green;cursor:pointer;">sauvegarder</tspan>';
        this.#arbre[id_bdd_de_la_base].arbre_svg[indice_svg_courant]={
            "type" : 'text' ,
            "id" : indice_svg_courant ,
            "id_parent" : indice_svg_courant - 1 ,
            "contenu" : contenu ,
            "proprietes" : {
                "id" : indice_svg_courant ,
                "type_element" : 'texte_id_bdd_de_la_base' ,
                "id_svg_de_la_base_en_cours" : this.#id_svg_de_la_base_en_cours ,
                "x" : this.#taille_bordure ,
                "y" : this.#taille_bordure + this.__ig1.css_dimensions.t_police ,
                "style" : "fill:blue;"
            }
        };
        indice_svg_courant++;
        var tab=[];
        if(this.#arbre[id_bdd_de_la_base].hasOwnProperty( 'matrice' )){
            tab=this.#arbre[id_bdd_de_la_base]['matrice'];
        }
        var l01=tab.length;
        /*
          
          =====================================================================================================
          recherche des meta de la base i
          =====================================================================================================
        */
        var meta_de_la_base='';
        var decallage_x=0;
        var decallage_y=0;
        for( let indice_matr=1 ; indice_matr < l01 ; indice_matr=tab[indice_matr][12] ){
            if(tab[indice_matr][3] === 0 && tab[indice_matr][1] === 'meta' && tab[indice_matr][2] === 'f'){
                var objxx=this.__ig1.__rev1.matrice_vers_source_rev1( tab , tab[indice_matr][7] , false , indice_matr , 0 , [] , null , true );
                if(objxx.__xst === __xsu){
                    let obj_meta_de_la_base=this.#corrige_meta_base( objxx.__xva , {} );
                    meta_de_la_base=obj_meta_de_la_base.texte;
                    decallage_x=obj_meta_de_la_base.decallage_x;
                    decallage_y=obj_meta_de_la_base.decallage_y;
                }else{
                    debugger;
                }
            }
        }
        /* console.log('%c on met à jour donnees_rev_meta_de_la_base avec meta_de_la_base='+meta_de_la_base,'background:hotpink;') */
        this.#arbre[id_bdd_de_la_base].arbre_svg[id_svg_rectangle_base_en_cours].proprietes['donnees_rev_meta_de_la_base']=meta_de_la_base;
        this.#arbre[id_bdd_de_la_base].arbre_svg[this.#id_svg_de_la_base_en_cours].proprietes.decallage_x=decallage_x;
        this.#arbre[id_bdd_de_la_base].arbre_svg[this.#id_svg_de_la_base_en_cours].proprietes.decallage_y=decallage_y;
        this.#arbre[id_bdd_de_la_base].arbre_svg[this.#id_svg_de_la_base_en_cours].proprietes.transform='translate(' + decallage_x + ',' + decallage_y + ')';
        /*
          =====================================================================================================
          debut de recherche des créer_table
          =====================================================================================================
        */
        for( let indice_matr=1 ; indice_matr < l01 ; indice_matr++ ){
            if(tab[indice_matr][7] === 0 && tab[indice_matr][1] === 'créer_table'){
                id_tab_table_en_cours=indice_matr;
                var obj=this.#ajouter_table_et_index_a_arbre( tab , id_tab_table_en_cours , indice_svg_courant , id_bdd_de_la_base , null );
                if(obj.__xst === __xsu){
                    indice_svg_courant=obj.indice_courant;
                    id_svg_conteneur_table=obj.id_svg_conteneur_table;
                }else{
                    debugger;
                }
            }
        }
        this.#modifier_les_references_des_liens( id_bdd_de_la_base );
        this.#dessiner_le_svg();
        let doublon_champ_index_deja_affiche=[];
        let message_doublons_champs=[];
        for( let i=0 ; i < this.tableau_des_bases_tables_champs.length ; i++ ){
            for( let j=i + 1 ; j < this.tableau_des_bases_tables_champs.length ; j++ ){
                if(this.tableau_des_bases_tables_champs[i][2] === this.tableau_des_bases_tables_champs[j][2]
                       && this.tableau_des_bases_tables_champs[i][0] === this.tableau_des_bases_tables_champs[j][0]
                ){
                    if(!doublon_champ_index_deja_affiche.includes( this.tableau_des_bases_tables_champs[i][2] )){
                        message_doublons_champs.push( '<b>' + this.tableau_des_bases_tables_champs[i][2] + '</b> ' + this.tableau_des_bases_tables_champs[i][0] + ' ' + this.tableau_des_bases_tables_champs[i][1] + ' / ' + this.tableau_des_bases_tables_champs[j][0] + ' ' + this.tableau_des_bases_tables_champs[j][1] + '' );
                        doublon_champ_index_deja_affiche.push( this.tableau_des_bases_tables_champs[i][2] );
                    }
                }
            }
        }
        if(message_doublons_champs.length > 0){
            this.__ig1.affiche_les_messages( {"__xst" : __xal ,"__xme" : 'Attention, doublons<br />' + message_doublons_champs.join( '<br />' )} );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    editer_le_schema( mat , d , chi_id_basedd ){
        if(chi_id_basedd === null){
            let l01=mat.length;
            for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
                if('chi_id_basedd' === mat[i][1] && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                    chi_id_basedd=parseInt( mat[i + 1][1] , 10 );
                }
            }
        }
        if(chi_id_basedd !== undefined){
            if(document.getElementById( 'bouton_bdd_' + chi_id_basedd ).className.indexOf( 'yy__1' ) < 0){
                document.getElementById( 'bouton_bdd_' + chi_id_basedd ).classList.add( 'yy__1' );
                var rev='';
                /* refZnDessin , nom_de_la_div_contenant_le_svg */
                rev+='   selectionner_une_base(id_bdd_de_la_base(' + chi_id_basedd + '))';
                this.#id_bdd_de_la_base_en_cours=parseInt( chi_id_basedd , 10 );
                let mat2=this.__ig1.__rev1.rev_tm( rev );
                this.__ig1.m1( 'v_svg_bdd1' , mat2.__xva , 0 );
                /* this.v_svg_bdd1.selectionner_une_base(chi_id_basedd); */
            }else{
                var rev='';
                /* refZnDessin , nom_de_la_div_contenant_le_svg */
                rev+='   déselectionner_une_base(id_bdd_de_la_base(' + chi_id_basedd + '))';
                let mat2=this.__ig1.__rev1.rev_tm( rev );
                this.__ig1.m1( 'v_svg_bdd1' , mat2.__xva , 0 );
                document.getElementById( 'bouton_bdd_' + chi_id_basedd ).classList.remove( 'yy__1' );
                document.getElementById( 'bouton_bdd_' + chi_id_basedd ).classList.remove( 'yy__3' );
                document.getElementById( 'vv_bouton_reecrire_general' ).style.visibility='hidden';
                document.getElementById( 'vv_bouton_sauver_general' ).style.visibility='hidden';
                document.getElementById( 'vv_bouton_editer_general' ).style.visibility='hidden';
                document.getElementById( 'vv_bouton_masquer_liens_grandeur' ).style.visibility='hidden';
            }
        }else{
            document.getElementById( 'message_dans_le_svg' ).innerHTML='Veuillez sélectionner une base';
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    editer_les_schemas2( mat , d , le_colis1=null ){
        let les_bases_a_editer='';
        let tab_les_bases_a_editer=[];
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if('les_bases_a_editer' === mat[i][1] && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                les_bases_a_editer=mat[i + 1][1];
                tab_les_bases_a_editer=les_bases_a_editer.split( ',' ).map( ( x ) => {
                    return(parseInt( x , 10 ));
            } );
            }
        }
        let o1='';
        o1+='<h1>édition du schéma</h1>';
        o1+='<div id="vv_liste_des_bases"></div>';
        o1+='<div id="div_svg1"';
        o1+=' style="background: url(';
        o1+='&quot;data:image/svg+xml,%3Csvg xmlns=\\&quot;http://www.w3.org/2000/svg\\&quot; ';
        o1+=' viewBox=\\&quot;0 0 10 10\\&quot;%3E%3Cpath d=\\&quot;M 0 0 l 10 10 l 0 -10 l -10 10 Z\\&quot;';
        o1+=' fill=\\&quot;black\\&quot;';
        o1+=' fill-opacity=\\&quot;.04\\&quot;/%3E%3C/svg%3E&quot;';
        o1+=') 208px 261px / 10px;">';
        o1+='    <svg id="refZnDessin" transform="rotate(0 0 0)" viewBox="0 0 400 400" style="border: 0; position: relative; background: transparent; top: 0px; left: 0px; width: 400px; height: 400px;">';
        o1+='        <text id="message_dans_le_svg" x="10" y="20" style="stroke:black;stroke-width:0.1;fill:black;">Veuillez patienter s\'il vous plaît !</text>';
        o1+='    </svg>';
        o1+='</div>';
        this.__ig1.maj_contenu_principal( o1 );
        document.getElementById( 'message_dans_le_svg' ).innerHTML='Veuillez patienter s\'il vous plaît !';
        if(le_colis1 !== null){
            this.__liste_des_projets=le_colis1.__xva.__liste_des_projets;
            let ret1=this.integrer_les_revs_des_bases( mat , d , le_colis1 );
            if(ret1.__xst !== __xsu){
                return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
            }
            let cmds='';
            for(let i in this.les_bases_du_projet){
                cmds+='<button data-bouton_pour_bdd="1" id="bouton_bdd_' + this.les_bases_du_projet[i]['T0_chi_id_basedd'] + '" ';
                if(tab_les_bases_a_editer.includes( this.les_bases_du_projet[i]['T0_chi_id_basedd'] )){
                    cmds+=' class="yy_b1 yy__3"';
                }else{
                    cmds+=' class="yy_b1"';
                }
                cmds+=' rev_clic1="';
                cmds+='m1(n1(' + this.moi + '),f1(editer_le_schema(chi_id_basedd(' + this.les_bases_du_projet[i]['T0_chi_id_basedd'] + '))))';
                cmds+='">base ' + this.les_bases_du_projet[i]['T0_chi_id_basedd'] + '</button>';
            }
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(zoomPlus()))">++</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(zoomMoins()))">--</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(x),valeur(-100))))">-100x</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(x),valeur(-10))))">-10x</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(x),valeur(+10))))">+10x</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(x),valeur(+100))))">+100x</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(y),valeur(-100))))">-100y</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(y),valeur(-10))))">-10y</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(y),valeur(+10))))">+10y</button>';
            cmds+='<button class="yy_b1" rev_clic1="m1(n1(' + this.moi + '),f1(dacaler_les_tables(direction(y),valeur(+100))))">+100y</button>';
            cmds+='<button class="yy_b1 yy__1" id="vv_bouton_editer_general" style="visibility:hidden;" rev_clic1="m1(n1(' + this.moi + '),f1(editer_la_base_en_cours()))">éditer</button>';
            cmds+='<button class="yy_b1 yy__1" id="vv_bouton_sauver_general" style="visibility:hidden;" rev_clic1="m1(n1(' + this.moi + '),f1(sauvegarder_la_base_en_cours()))">sauver</button>';
            cmds+='<button class="yy_b1 yy__3" id="vv_bouton_reecrire_general" style="visibility:hidden;" rev_clic1="m1(n1(' + this.moi + '),f1(reecrire_la_base_a_partir_du_shema()))' + '">réécrire</button>';
            cmds+='<button class="yy_b1 yy__1" id="vv_bouton_masquer_liens_grandeur" style="visibility:hidden;" rev_clic1="m1(n1(' + this.moi + '),f1(vv_bouton_masquer_liens_grandeur()))" value="0" title="masquer les liens grandeur">masquer grandeur</button>';
            document.getElementById( 'vv_liste_des_bases' ).innerHTML=cmds;
            var rev='';
            this.init001( 'refZnDessin' , 'div_svg1' );
            this.editer_le_schema( null , null , tab_les_bases_a_editer[0] );
            window.location.hash='#pm1(m1(n1(' + this.moi + '),f1(editer_les_schemas2(les_bases_a_editer(\'' + les_bases_a_editer + '\')))))';
            return({"__xst" : __xsu});
        }
        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
    }
    /*
      =============================================================================================================
    */
    integrer_les_revs_des_bases( mat , d , le_colis1 ){
        /* console.log( 'integrer_les_revs_des_bases' ); */
        this.les_bases_du_projet=le_colis1.__xva.les_bases_du_projet;
        /* this.#arbre={}; */
        for(let i in le_colis1.__xva.les_bases_du_projet){
            /* obj */
            this.#arbre[le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd']]={
                 /*  */
                "chp_rev_travail_basedd" : le_colis1.__xva.les_bases_du_projet[i]['T0_chp_rev_travail_basedd'] ,
                "arbre_svg" : []
            };
            if(le_colis1.__xva.les_bases_du_projet[i]['T0_chp_rev_travail_basedd'] === ''
                   || le_colis1.__xva.les_bases_du_projet[i]['T0_chp_rev_travail_basedd'] === null
            ){
            }else{
                var obj1=this.__ig1.__rev1.rev_tm( le_colis1.__xva.les_bases_du_projet[i]['T0_chp_rev_travail_basedd'] );
                if(obj1.__xst === __xsu){
                    this.#arbre[le_colis1.__xva.les_bases_du_projet[i]['T0_chi_id_basedd']]['matrice']=obj1.__xva;
                }else{
                    return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                }
            }
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    dacaler_les_tables( mat , d ){
        let l01=mat.length;
        let direction='';
        let valeur=0;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'direction' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                direction=mat[i + 1][1];
            }else if(mat[i][1] === 'valeur' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                valeur=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if((direction === 'x' || direction === 'y') && this.__ig1.est_num( valeur )){
            return(this.plus_n_x( valeur , direction ));
        }
        return({"__xst" : __xer});
    }
    /*
      =============================================================================================================
      décaler toutes les tables
    */
    plus_n_x( nb_pix , axe ){
        if(this.#id_bdd_de_la_base_en_cours > 0){
            let tab1=this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg;
            for( let i=0 ; i < tab1.length ; i++ ){
                let elem=tab1[i];
                if(elem){
                    if(elem.type === 'g'
                           && elem.hasOwnProperty( 'proprietes' )
                           && elem.proprietes.hasOwnProperty( 'type_element' )
                           && elem.proprietes.type_element === 'conteneur_de_table'
                    ){
                        let t=elem.proprietes.transform;
                        if(t){
                            let p1=this.__ig1.__rev1.t2m( t );
                            if(p1.__xst === __xsu){
                                if(p1.__xva.length === 4
                                       && p1.__xva[1][1] === 'translate'
                                       && p1.__xva[1][2] === 'f'
                                       && p1.__xva[1][8] === 2
                                       && p1.__xva[2][2] === 'c'
                                       && p1.__xva[3][2] === 'c'
                                ){
                                    if(this.__ig1.est_num( p1.__xva[2][1] ) && this.__ig1.est_num( p1.__xva[3][1] )){
                                        if(axe === 'x'){
                                            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.transform='translate(' + (parseFloat( p1.__xva[2][1] ) + nb_pix) + ',' + parseFloat( p1.__xva[3][1] ) + ')';
                                            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.decallage_x=parseFloat( p1.__xva[2][1] ) + nb_pix;
                                        }else if(axe === 'y'){
                                            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.transform='translate(' + parseFloat( p1.__xva[2][1] ) + ',' + (parseFloat( p1.__xva[3][1] ) + nb_pix) + ')';
                                            this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.decallage_y=parseFloat( p1.__xva[3][1] ) + nb_pix;
                                        }
                                    }
                                }
                            }
                        }
                    }else if(elem.type === 'rect'
                           && elem.hasOwnProperty( 'proprietes' )
                           && elem.proprietes.hasOwnProperty( 'type_element' )
                           && elem.proprietes.type_element === 'rectangle_de_table'
                    ){
                        let t=elem.proprietes.meta_rev_de_la_table;
                        if(t){
                            let p1=this.__ig1.__rev1.t2m( t );
                            if(p1.__xst === __xsu){
                                let l01=p1.__xva.length;
                                for( let j=1 ; j < l01 ; j=p1.__xva[j][12] ){
                                    if(p1.__xva[j][1] === 'meta' && p1.__xva[j][2] === 'f'){
                                        for( let k=j + 1 ; k < l01 ; k=p1.__xva[k][12] ){
                                            if(p1.__xva[k][1] === 'transform_table_sur_svg' && p1.__xva[k][2] === 'f'){
                                                for( let l=k + 1 ; l < l01 ; l=p1.__xva[l][12] ){
                                                    if(p1.__xva[l][1] === 'translate'
                                                           && p1.__xva[l][2] === 'f'
                                                           && p1.__xva[l][8] === 2
                                                           && p1.__xva[l + 1][2] === 'c'
                                                           && p1.__xva[l + 2][2] === 'c'
                                                    ){
                                                        if(this.__ig1.est_num( p1.__xva[l + 1][1] ) && this.__ig1.est_num( p1.__xva[l + 2][1] )){
                                                            if(axe === 'x'){
                                                                p1.__xva[l + 1][1]=parseFloat( p1.__xva[l + 1][1] ) + nb_pix;
                                                            }else if(axe === 'y'){
                                                                p1.__xva[l + 2][1]=parseFloat( p1.__xva[l + 2][1] ) + nb_pix;
                                                            }
                                                            let re_meta=this.__ig1.__rev1.m2t( p1.__xva , j );
                                                            if(re_meta.__xst === __xsu){
                                                                this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.meta_rev_de_la_table='meta(' + re_meta.__xva + ')';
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
                    }else if(elem.type === 'path'
                           && elem.hasOwnProperty( 'proprietes' )
                           && elem.proprietes.hasOwnProperty( 'type_element' )
                           && elem.proprietes.type_element === 'reference_croisée'
                    ){
                        let le_d=elem.proprietes.d;
                        let le_tab_d=le_d.split( ' ' );
                        le_tab_d[1]=parseFloat( le_tab_d[1] ) + nb_pix;
                        le_tab_d[8]=parseFloat( le_tab_d[8] ) + nb_pix;
                        this.#arbre[this.#id_bdd_de_la_base_en_cours].arbre_svg[i].proprietes.d=le_tab_d.join( ' ' );
                        /* conteneur_reference_croisée */
                    }
                }
            }
            this.#dessiner_le_svg();
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zoom_moins( mat , d ){
        let rev='';
        rev+='zoomMoins()';
        let mat2=this.__ig1.__rev1.rev_tm( rev );
        this.__ig1.m1( 'v_svg_bdd1' , mat2.__xva , 0 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zoom_plus( mat , d ){
        let rev='';
        rev+='zoomPlus()';
        let mat2=this.__ig1.__rev1.rev_tm( rev );
        this.__ig1.m1( 'v_svg_bdd1' , mat2.__xva , 0 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zoomMoins(){
        this.zoomPlusMoins( 2 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zoomPlus(){
        this.zoomPlusMoins( 0.5 );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zoom_avec_bouton( sens ){
        debugger;
    }
    /*
      =============================================================================================================
    */
    zoom_avec_roulette( e ){
        if(e.ctrlKey === true){
            /*
              le controle zoom du navigateur ne doit pas zoomer le svg
            */
            return;
        }
        /*
          
          pour éviter de faire un défilement de page 
        */
        if(e.deltaY > 0){
            this.zoomPlusMoins( 2 );
        }else{
            this.zoomPlusMoins( 0.5 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zoomPlusMoins( n ){
        var vb=this.#svg_dessin.getAttribute( 'viewBox' );
        if(vb != null){
            if(this.#_dssvg.zoom1 == 256 && n == 2){
            }else if(this.#_dssvg.zoom1 == 0.03125 && n == 0.5){
            }else{
                this.#_dssvg.zoom1=this.#_dssvg.zoom1 * n;
                if(n === 2){
                    this.#_dssvg.viewBoxInit[2]*=2;
                    this.#_dssvg.viewBoxInit[3]*=2;
                }else{
                    this.#_dssvg.viewBoxInit[2]/=2;
                    this.#_dssvg.viewBoxInit[3]/=2;
                }
                this.setAttributeViewBox();
            }
        }
    }
    /*
      =============================================================================================================
    */
    setAttributeViewBox(){
        this.#svg_dessin.setAttribute( 'viewBox' , this.#_dssvg.viewBoxInit.join( ' ' ) );
        /*
          
          this.#_dssvg.zoom1=0.5 => zoom*2 on voit en grand
        */
        if(this.#_dssvg.zoom1 >= 2){
            /* si tout est affiché en petit, on met un fond roze avec des tailles de carrés de 100 px */
            this.#div_svg.style.background='url(\'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Cpath d="M 0 0 l 100 100 l 0 -100 l -100 100 Z" fill="pink" fill-opacity=".30"/%3E%3C/svg%3E\')';
            this.#div_svg.style.backgroundSize=(100 / this.#_dssvg.zoom1) + 'px';
            this.#div_svg.style.backgroundPositionX=((-this.#_dssvg.viewBoxInit[0]) * this.#_dssvg.zoom1) + 'px';
            this.#div_svg.style.backgroundPositionY=((-this.#_dssvg.viewBoxInit[1]) * this.#_dssvg.zoom1) + 'px';
        }else if(true || this.#_dssvg.zoom1 > 0.125){
            /* si tout est affiché en grand, on met un gris roze avec des tailles de carrés de 100 px */
            this.#div_svg.style.background='url(\'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"%3E%3Cpath d="M 0 0 l 10 10 l 0 -10 l -10 10 Z" fill="black" fill-opacity=".04"/%3E%3C/svg%3E\')';
            this.#div_svg.style.backgroundSize=(10 / this.#_dssvg.zoom1) + 'px';
            this.#div_svg.style.backgroundPositionX=((-this.#_dssvg.viewBoxInit[0]) * this.#_dssvg.zoom1) + 'px';
            this.#div_svg.style.backgroundPositionY=((-this.#_dssvg.viewBoxInit[1]) * this.#_dssvg.zoom1) + 'px';
        }
    }
}
export{v_svg_bdd1 as v_svg_bdd1};