/* utiliser(champ(T0,fld_adresse_fournisseur),tag_pref(br),tag_prop('color:red')) */
const __xer=0;
const __xsu=1;
const __xal=2;
const __xif=3;
const __xdv=4;
const __xst='__xst';
const __xva='__xva';
const __xsi='__xsi';
const __xac='__xac';
/*
  transformer_requete_en_fonction_js1
  transform_source_rev_vers_sql
  traiter_donnees_bases_rev
  convertir_rev_pour_construction
  x_ecran_concevoir_une_requete1_c
  compiler_en_ligne
*/
import {w_rev_vers_sql1} from '/f0?n0=w_rev_vers_sql1_.js';
import {_rev_de_sql_vers_js1} from '/f0?n0=_rev_de_sql_vers_js1_.js';
const CRLF='\r\n';
class x_ecran_concevoir_une_requete1{
    moi='x_ecran_concevoir_une_requete1';
    #nom_de_la_variable='';
    #obj_init={};
    /*
      structure principale de ce programme
    */
    #obj_webs_init={
        "type_de_requete" : 'liste_ecran' ,
        "bases" : {} ,
        "ordre_des_tables" : [] ,
        "nom_zone_cible" : 'champs_sortie' ,
        "indice_table_pour_jointure_gauche" : 0 ,
        "gauche_0_droite_1" : 0 ,
        "champs_sortie" : [] ,
        "conditions" : [] ,
        "complements" : [] ,
        "tableau_des_bases_tables_champs" : {} ,
        "ne_pas_tester_les_dependances_de_suppression" : 0 ,
        "ne_pas_exclure_les_id_a_ne_pas_supprimer" : 0 ,
        "ne_pas_traiter_la_maj_ts_modification" : 0 ,
        "ne_pas_traiter_la_maj_ts_creation" : 0 ,
        "ne_pas_traiter_le_numero_de_revision" : 0 ,
        "inclure_le_prefixe_de_la_base_devant_la_table" : 0 ,
        "insert_brut" : 0
    };
    #obj_webs={};
    #div_de_travail=null;
    #deb_selection_dans_formule=0;
    #globale_id_requete=0;
    #globale_rev_requete='';
    #globale_type_requete='';
    #globale_commentaire_requete='';
    #globale_chp_table_reference_requete='';
    #globale_che_base_reference_requete='';
    #che_est_souche_requete='0';
    __m_rev_vers_sql1=null;
    __ig1=null;
    /*
      =============================================================================================================
    */
    enregistrer_la_requete_en_base( mat , d ){
        this.__ig1.redirection1( 'm1(n1(requetes1),f1(entree_module()))' , null );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    bouton_ajouter_le_rev_en_base( mat , d ){
        let chi_id_requete=0;
        let chi_id_basedd=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'chi_id_requete' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                chi_id_requete=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'chi_id_basedd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                chi_id_basedd=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.__ig1.supprimer_les_messages();
        var obj1=this.__ig1.__rev1.rev_tm( document.getElementById( 'vv_zone_rev_01' ).value );
        if(obj1.__xst === __xsu){
            var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                let obj={
                    "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(enregistrer_la_requete_en_base())))' ,
                    "__xva" : {
                        "rev" : document.getElementById( 'vv_zone_rev_01' ).value ,
                        "sql" : document.getElementById( 'txtar2' ).value ,
                        "js" : document.getElementById( 'js1_de_la_requete' ).value ,
                        "type" : this.#obj_webs.type_de_requete ,
                        "cht_matrice_requete" : obj1.__xva ,
                        "cht_commentaire_requete" : document.getElementById( 'cht_commentaire_requete' ).value ,
                        "chi_id_requete" : chi_id_requete ,
                        "che_base_reference_requete" : chi_id_basedd ,
                        "che_est_souche_requete" : parseInt( document.getElementById( 'che_est_souche_requete' ).value , 10 ) ,
                        "chp_table_reference_requete" : document.getElementById( 'chp_table_reference_requete' ).value
                    }
                };
                this.__ig1.envoyer_un_colis_au_worker( obj );
            }else{
                debugger;
                return({"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2()});
            }
        }else{
            debugger;
            return({"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2()});
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    retirer_ce_champ_de_complements( mat , d ){
        if(confirm( 'Certain ?' )){
            this.#obj_webs.complements.splice( ind , 1 );
            this.#mettre_en_stokage_local_et_afficher();
        }
    }
    /*
      =============================================================================================================
    */
    retirer_ce_champ_de_where( mat , d ){
        if(confirm( 'Certain ?' )){
            this.#obj_webs.conditions=[];
            this.#mettre_en_stokage_local_et_afficher();
        }
    }
    /*
      =============================================================================================================
    */
    selectionner_champs_destination2( mat , d ){
        let champs_selectionnes='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'champs_selectionnes' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                champs_selectionnes=mat[i + 1][1];
            }
        }
        this.#obj_webs.nom_zone_cible=champs_selectionnes;
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    selectionner_ou_deselectionner_cette_base( mat , d ){
        let chi_id_basedd=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'chi_id_basedd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                chi_id_basedd=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var i={};
        for(i in this.#obj_webs['bases']){
            if(chi_id_basedd === this.#obj_webs['bases'][i]['chi_id_basedd']){
                if(this.#obj_webs['bases'][i].selectionne === true){
                    this.#obj_webs['bases'][i].selectionne=false;
                    var liste_des_tables_a_retirer=[];
                    var k=0;
                    for( k=0 ; k < this.#obj_webs['ordre_des_tables'].length ; k++ ){
                        if(this.#obj_webs['ordre_des_tables'][k].id_bdd === chi_id_basedd){
                            liste_des_tables_a_retirer.push( k );
                        }
                    }
                    var k=liste_des_tables_a_retirer.length - 1;
                    for( k=liste_des_tables_a_retirer.length - 1 ; k >= 0 ; k-- ){
                        this.#obj_webs['ordre_des_tables'].splice( liste_des_tables_a_retirer[k] , 1 );
                    }
                }else{
                    this.#obj_webs['bases'][i].selectionne=true;
                }
                break;
            }
        }
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_inclure_le_prefixe_de_la_base_devant_la_table( mat , d ){
        this.#obj_webs.inclure_le_prefixe_de_la_base_devant_la_table=document.getElementById( 'vv_inclure_le_prefixe_de_la_base_devant_la_table' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_insert_brut( mat , d ){
        this.#obj_webs.insert_brut=document.getElementById( 'vv_insert_brut' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_ne_pas_traiter_la_maj_ts_creation( mat , d ){
        this.#obj_webs.ne_pas_traiter_la_maj_ts_creation=document.getElementById( 'vv_ne_pas_traiter_la_maj_ts_creation' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_ne_pas_traiter_le_numero_de_revision( mat , d ){
        this.#obj_webs.ne_pas_traiter_le_numero_de_revision=document.getElementById( 'vv_ne_pas_traiter_le_numero_de_revision' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_ne_pas_traiter_la_maj_ts_modification( mat , d ){
        this.#obj_webs.ne_pas_traiter_la_maj_ts_modification=document.getElementById( 'vv_ne_pas_traiter_la_maj_ts_modification' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_ne_pas_tester_les_dependances_de_suppression( mat , d ){
        this.#obj_webs.ne_pas_tester_les_dependances_de_suppression=document.getElementById( 'vv_ne_pas_tester_les_dependances_de_suppression' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_ne_pas_exclure_les_id_a_ne_pas_supprimer( mat , d ){
        this.#obj_webs.ne_pas_exclure_les_id_a_ne_pas_supprimer=document.getElementById( 'vv_ne_pas_exclure_les_id_a_ne_pas_supprimer' ).checked ? ( 1 ) : ( 0 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    changer_la_jointure( mat , d ){
        /* ind , element_html ]{ */
        let nom_zone='';
        let ind=-1;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'nom_zone' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_zone=mat[i + 1][1];
            }else if(mat[i][1] === 'ind' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                ind=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#obj_webs['ordre_des_tables'][ind].jointure=document.getElementById( nom_zone ).value;
        this._rev_de_sql_vers_js1.changer_la_jointure( ind , document.getElementById( nom_zone ).value );
        this.#mettre_en_stokage_local_et_afficher( 'changer_la_jointure(' + nom_zone + ')' );
    }
    /*
      =============================================================================================================
    */
    selectionner_champs_destination1( mat , d ){
        /* champs_selectionnes , indice_table , gauche_0_droite_1 ]{ */
        let champs_selectionnes='';
        let indice_table=-1;
        let gauche_0_droite_1='';
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'id_bdd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'gauche_0_droite_1' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                gauche_0_droite_1=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'champs_selectionnes' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                champs_selectionnes=mat[i + 1][1];
            }else if(mat[i][1] === 'indice_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                indice_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(champs_selectionnes === 'champs_jointure_gauche'){
            this.#obj_webs.nom_zone_cible=champs_selectionnes;
            this.#obj_webs.indice_table_pour_jointure_gauche=indice_table;
            this.#obj_webs.gauche_0_droite_1=gauche_0_droite_1;
        }else{
            this.#obj_webs.nom_zone_cible=champs_selectionnes;
        }
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    maj_type_de_requete( mat , d ){
        this.#obj_webs.type_de_requete=document.getElementById( 'type_de_requete' ).value;
        if(this.#obj_webs.type_de_requete === 'insert'){
            this.#obj_webs.nom_zone_cible='champs_sortie';
        }
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    retirer_ce_champ_de_sortie( mat , d ){
        if(!confirm( 'Certain ?' )){
            return;
        }
        let ind=0;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === 'ind' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                ind=parseInt( mat[i + 1][1] , 10 );
            }
        }
        this.#obj_webs.champs_sortie.splice( ind , 1 );
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    selectionner_ce_champ( mat , d ){
        let nom_du_champ='';
        let nom_de_la_table='';
        let id_bdd=0;
        let indice_table=0;
        let Tn='';
        let prefix_numerique_table=-1;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'id_bdd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'Tn' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                Tn=mat[i + 1][1];
            }else if(mat[i][1] === 'indice_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                indice_table=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'prefix_numerique_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                prefix_numerique_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var nom_zone_cible='champs_sortie';
        if(this.#obj_webs.type_de_requete === 'update'){
            /* pour un update, on peut ajouter des tables jointes pour le visualisation */
            if(this.#obj_webs.nom_zone_cible === "champs_jointure_gauche"){
                let action_rev=null;
                if(this.#obj_webs.gauche_0_droite_1 === 0){
                    if(indice_table !== this.#obj_webs.indice_table_pour_jointure_gauche){
                        return({
                                "__xst" : __xer ,
                                "__xme" : "le premier champ de la jointure doit appartenir à la table T" + this.#obj_webs.indice_table_pour_jointure_gauche
                            });
                    }
                    this.#obj_webs.ordre_des_tables[this.#obj_webs.indice_table_pour_jointure_gauche].champs_jointure_gauche.champ_table_mere={
                         /*  */
                        "nom_du_champ" : nom_du_champ ,
                        "nom_de_la_table" : nom_de_la_table ,
                        "id_bdd" : id_bdd ,
                        "indice_table" : indice_table ,
                        "prefix_numerique_table" : prefix_numerique_table >= 0 ? ( prefix_numerique_table ) : ( parseInt( Tn.substr( 1 ) , 10 ) )
                    };
                    this.#obj_webs.gauche_0_droite_1=1;
                    this._rev_de_sql_vers_js1.changer_gauche_0_droite_1( 1 );
                }else{
                    if(indice_table === this.#obj_webs.indice_table_pour_jointure_gauche){
                        return({
                                "__xst" : __xer ,
                                "__xme" : "le deuxième champ de la jointure doit appartenir à une table autre que T" + this.#obj_webs.indice_table_pour_jointure_gauche
                            });
                    }
                    this.#obj_webs.ordre_des_tables[this.#obj_webs.indice_table_pour_jointure_gauche].champs_jointure_gauche.champ_table_fille={
                         /*  */
                        "nom_du_champ" : nom_du_champ ,
                        "nom_de_la_table" : nom_de_la_table ,
                        "id_bdd" : id_bdd ,
                        "indice_table" : indice_table ,
                        "prefix_numerique_table" : prefix_numerique_table >= 0 ? ( prefix_numerique_table ) : ( parseInt( Tn.substr( 1 ) , 10 ) )
                    };
                    action_rev='selectionner_champ_pere()';
                    this.#obj_webs.nom_zone_cible="champs_sortie";
                    this._rev_de_sql_vers_js1.changer_nom_zone_cible( 'champs_sortie' );
                }
                this.#mettre_en_stokage_local_et_afficher( action_rev );
                return;
            }else{
                if(this.#obj_webs[nom_zone_cible].length === 0){
                    this.#obj_webs[nom_zone_cible].push( {"type_d_element" : 'formule' ,"formule" : 'affecte(champ(`' + nom_du_champ + '`), :n_' + nom_du_champ + ')'} );
                }else{
                    if(this.#obj_webs[nom_zone_cible].length === 1 && this.#obj_webs[nom_zone_cible][0].type_d_element === 'formule'){
                        this.#obj_webs[nom_zone_cible][0].formule+='affecte(champ(`' + nom_du_champ + '`), :n_' + nom_du_champ + ')';
                    }else{
                        debugger;
                    }
                }
            }
        }else{
            if(this.#obj_webs.type_de_requete !== 'insert'){
                /* select , delete , liste_ecran */
                if(this.#obj_webs.nom_zone_cible === "champs_jointure_gauche"){
                    let action_rev=null;
                    if(this.#obj_webs.gauche_0_droite_1 === 0){
                        if(indice_table !== this.#obj_webs.indice_table_pour_jointure_gauche){
                            return({
                                    "__xst" : __xer ,
                                    "__xme" : "le premier champ de la jointure doit appartenir à la table T" + this.#obj_webs.indice_table_pour_jointure_gauche
                                });
                        }
                        this.#obj_webs.ordre_des_tables[this.#obj_webs.indice_table_pour_jointure_gauche].champs_jointure_gauche.champ_table_mere={
                             /*  */
                            "nom_du_champ" : nom_du_champ ,
                            "nom_de_la_table" : nom_de_la_table ,
                            "id_bdd" : id_bdd ,
                            "indice_table" : indice_table ,
                            "prefix_numerique_table" : parseInt( Tn.substr( 1 ) , 10 )
                        };
                        this.#obj_webs.gauche_0_droite_1=1;
                        this._rev_de_sql_vers_js1.changer_gauche_0_droite_1( 1 );
                    }else{
                        if(indice_table === this.#obj_webs.indice_table_pour_jointure_gauche){
                            return({
                                    "__xst" : __xer ,
                                    "__xme" : "le deuxième champ de la jointure doit appartenir à une table autre que T" + this.#obj_webs.indice_table_pour_jointure_gauche
                                });
                        }
                        this.#obj_webs.ordre_des_tables[this.#obj_webs.indice_table_pour_jointure_gauche].champs_jointure_gauche.champ_table_fille={
                             /*  */
                            "nom_du_champ" : nom_du_champ ,
                            "nom_de_la_table" : nom_de_la_table ,
                            "id_bdd" : id_bdd ,
                            "indice_table" : indice_table ,
                            "prefix_numerique_table" : parseInt( Tn.substr( 1 ) , 10 )
                        };
                        action_rev='selectionner_champ_pere()';
                        this.#obj_webs.nom_zone_cible="champs_sortie";
                        this._rev_de_sql_vers_js1.changer_nom_zone_cible( 'champs_sortie' );
                    }
                    this.#mettre_en_stokage_local_et_afficher( action_rev );
                    return;
                }else{
                    var lst=document.getElementsByName( 'champs_selectionnes' );
                    var i=0;
                    for( i=0 ; i < lst.length ; i++ ){
                        if(lst[i].checked === true){
                            nom_zone_cible=lst[i].value;
                            break;
                        }
                    }
                }
            }else{
                nom_zone_cible='champs_sortie';
            }
            this.#obj_webs[nom_zone_cible].push( {
                     /*  */
                    "alias_du_champ" : '' ,
                    "Tn" : '' ,
                    "id_bdd" : id_bdd ,
                    "nom_de_la_table" : nom_de_la_table ,
                    "nom_du_champ" : nom_du_champ ,
                    "indice_table" : indice_table ,
                    "type_d_element" : 'champ' ,
                    "formule" : 'champ'
                } );
        }
        this.#obj_webs.nom_zone_cible=nom_zone_cible;
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    selectionner_ou_deselectionner_cette_table( mat , d ){
        let id_bdd=0;
        let nom_de_la_table='';
        let selectionner=0;
        let indice_table=0;
        let alias_de_la_table='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_bdd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'alias_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                alias_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'selectionner' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                selectionner=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'indice_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                indice_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(selectionner === 0){
            /* on DE-sélectionne */
            let prefix_du_champ='';
            let liste_indice_formule=[];
            /*
              retirer les champs complements
            */
            for( let k=this.#obj_webs['complements'].length - 1 ; k >= 0 ; k-- ){
                if(this.#obj_webs['complements'][k].type_d_element === 'formule'){
                    liste_indice_formule=[];
                    let formule=this.#obj_webs['complements'][k].formule;
                    var matriceFonction=this.__ig1.__rev1.rev_tm( formule );
                    var mat=matriceFonction.__xva;
                    var l01=mat.length;
                    for( let i=1 ; i < l01 ; i++ ){
                        if(mat[i][1] === 'champ' && mat[i][2] === 'f'){
                            if(mat[i][8] === 2){
                                prefix_du_champ=mat[i + 1][1];
                                let nom_du_champ=mat[i + 2][1];
                                if(nom_du_champ !== '' && alias_de_la_table === prefix_du_champ){
                                    let indice_parent=mat[i][7];
                                    if(!liste_indice_formule.includes( indice_parent )){
                                        liste_indice_formule.push( indice_parent );
                                    }
                                }
                            }else{
                                debugger;
                            }
                        }
                    }
                    if(liste_indice_formule.length > 0){
                        for( let j=liste_indice_formule.length - 1 ; j >= 0 ; j-- ){
                            this.__ig1.__rev1.supprimer_un_element_de_la_matrice( mat , liste_indice_formule[j] , 0 );
                        }
                        if(mat.length === 2){
                            this.#obj_webs['complements']=[];
                        }else{
                            let text_rev='';
                            let obj1=this.__ig1.__rev1.matrice_vers_source_rev1( mat , 0 , true , 1 );
                            if(obj1.__xst === __xsu){
                                this.#obj_webs['complements'][k].formule=obj1.__xva;
                            }else{
                                return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2() + 'requete manuelle avec rev incorrecte '} ));
                            }
                        }
                    }else{
                        /* debugger; */
                    }
                }else{
                    if(this.#obj_webs['complements'][k].Tn === alias_de_la_table){
                        this.#obj_webs['complements'].splice( k , 1 );
                    }
                }
            }
            /*
              retirer les champs sortie
            */
            for( let k=this.#obj_webs['champs_sortie'].length - 1 ; k >= 0 ; k-- ){
                if(this.#obj_webs['champs_sortie'][k].type_d_element === 'formule'){
                }else{
                    if(this.#obj_webs['champs_sortie'][k].Tn === alias_de_la_table){
                        this.#obj_webs['champs_sortie'].splice( k , 1 );
                    }
                }
            }
            for( let k=this.#obj_webs['conditions'].length - 1 ; k >= 0 ; k-- ){
                if(this.#obj_webs['conditions'][k].type_d_element === 'formule'){
                    liste_indice_formule=[];
                    let formule=this.#obj_webs['conditions'][k].formule;
                    var matriceFonction=this.__ig1.__rev1.rev_tm( formule );
                    var mat=matriceFonction.__xva;
                    var l01=mat.length;
                    for( let i=1 ; i < l01 ; i++ ){
                        if(mat[i][1] === 'champ' && mat[i][2] === 'f'){
                            if(mat[i][8] === 2){
                                prefix_du_champ=mat[i + 1][1];
                                let nom_du_champ=mat[i + 2][1];
                                if(nom_du_champ !== '' && alias_de_la_table === prefix_du_champ){
                                    let indice_parent=mat[i][7];
                                    if(!liste_indice_formule.includes( indice_parent )){
                                        liste_indice_formule.push( indice_parent );
                                    }
                                }
                            }else{
                                debugger;
                            }
                        }
                    }
                    if(liste_indice_formule.length > 0){
                        for( let j=liste_indice_formule.length - 1 ; j >= 0 ; j-- ){
                            this.__ig1.__rev1.supprimer_un_element_de_la_matrice( mat , liste_indice_formule[j] , 0 );
                        }
                        if(mat.length === 2){
                            this.#obj_webs['conditions']=[];
                        }else{
                            let text_rev='';
                            let obj1=this.__ig1.__rev1.matrice_vers_source_rev1( mat , 0 , true , 1 );
                            if(obj1.__xst === __xsu){
                                this.#obj_webs['conditions'][k].formule=obj1.__xva;
                            }else{
                                return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2() + 'requete manuelle avec rev incorrecte '} ));
                            }
                        }
                    }else{
                        /* debugger; */
                    }
                }else{
                    debugger;
                    if(this.#obj_webs['conditions'][k].id_bdd === id_bdd
                           && this.#obj_webs['conditions'][k].nom_de_la_table === nom_de_la_table
                           && indice_table === this.#obj_webs['conditions'][k].indice_table
                    ){
                        liste_des_champ_a_retirer.push( k );
                    }
                }
            }
            for( let j=this.#obj_webs['ordre_des_tables'].length - 1 ; j >= 0 ; j-- ){
                if(this.#obj_webs['ordre_des_tables'][j].alias_de_la_table === alias_de_la_table){
                    this.#obj_webs['ordre_des_tables'].splice( j , 1 );
                    break;
                }
            }
            if(this.#obj_webs['ordre_des_tables'].length === 0){
                for(let j in this.#obj_webs['bases'][id_bdd]['tables']){
                    if(j === nom_de_la_table){
                        this.#obj_webs['bases'][id_bdd]['tables'][j].active=false;
                    }
                }
            }else{
                /* debugger; */
            }
        }else{
            /* on sélectionne */
            let nom_jointure='table_reference';
            if(this.#obj_webs['ordre_des_tables'].length > 0){
                nom_jointure='jointure_croisée';
            }
            this.#obj_webs['ordre_des_tables'].push( {
                    "id_bdd" : id_bdd ,
                    "nom_de_la_table" : nom_de_la_table ,
                    "indice_table" : this.#obj_webs['ordre_des_tables'].length ,
                    "alias_de_la_table" : 'T' + this.#obj_webs['ordre_des_tables'].length ,
                    "jointure" : nom_jointure ,
                    "champs_jointure_gauche" : {"champ_table_fille" : null ,"champ_table_mere" : null}
                } );
        }
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    ajouter_la_formule( mat , d ){
        let destination='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'destination' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                destination=mat[i + 1][1];
            }
        }
        var zone_formule=document.getElementById( 'zone_formule' );
        var rev_de_la_formule=zone_formule.value;
        var obj=this.__ig1.__rev1.rev_tcm( rev_de_la_formule );
        if(obj.__xst === __xsu){
            if(!this.#obj_webs[destination]){
                this.#obj_webs[destination]=[];
            }
            if(destination === 'specifites_champs_update'){
                this.#obj_webs.specifites_champs_update={};
                let l01=obj.__xva.length;
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === 'specifites_champs_update' && obj.__xva[i][2] === 'f'){
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] !== '' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion specifites_champs_update " + this.__ig1.nl2()});
                                }
                                this.#obj_webs.specifites_champs_update[obj.__xva[j][1]]=objt.__xva;
                            }
                        }
                    }
                }
            }else if(destination === 'specifites_champs_insert'){
                this.#obj_webs.specifites_champs_insert={};
                let l01=obj.__xva.length;
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === 'specifites_champs_insert' && obj.__xva[i][2] === 'f'){
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] !== '' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion specifites_champs_insert " + this.__ig1.nl2()});
                                }
                                this.#obj_webs.specifites_champs_insert[obj.__xva[j][1]]=objt.__xva;
                            }
                        }
                    }
                }
            }else{
                this.#obj_webs[destination].push( {"type_d_element" : 'formule' ,"formule" : rev_de_la_formule} );
            }
            this.__ig1.fermer_la_sous_fenetre();
            this.#mettre_en_stokage_local_et_afficher();
        }
    }
    /*
      =============================================================================================================
    */
    ajouter_une_formule( mat , d ){
        let destination='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'destination' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                destination=mat[i + 1][1];
            }
        }
        this.#deb_selection_dans_formule=-1;
        var t='';
        var tabchamps=[];
        let indice_table_precedent='';
        let postfix_table='';
        t+='<h1>ajouter une formule</h1>';
        if(this.#obj_webs['ordre_des_tables'].length > 0){
            for( let i=0 ; i < this.#obj_webs['ordre_des_tables'].length ; i++ ){
                const elem=this.#obj_webs['ordre_des_tables'][i];
                const les_champs=this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs'];
                let postfix_du_champ='';
                if(elem.indice_table !== indice_table_precedent){
                    /* */
                    t+='T' + elem.indice_table + ' : ' + elem.nom_de_la_table;
                    /* */
                    postfix_du_champ='';
                    let pos1=les_champs[0].nom_du_champ.lastIndexOf('_');
                    if(pos1>0){
                        postfix_du_champ=les_champs[0].nom_du_champ.substr(pos1);
                        for( let j=0 ; j < les_champs.length ; j++ ){
                            pos1=les_champs[i].nom_du_champ.lastIndexOf('_');
                            if(les_champs[0].nom_du_champ.substr(pos1) !== postfix_du_champ){
                                postfix_du_champ='';
                                break;
                            }
                        }
                    }
                }
                var id_du_champ={};
                for(id_du_champ in les_champs){
                    var cmd='';
                    let nom_du_champ=les_champs[id_du_champ].nom_du_champ;
                    cmd+='m1(n1(' + this.moi + '),f1(ajouter_ce_champ_dans_la_formule(';
                    cmd+='  nom_du_champ(' + nom_du_champ + '),';
                    cmd+='  nom_de_la_table(' + elem.nom_de_la_table + '),';
                    cmd+='  id_bdd(' + elem.id_bdd + '),';
                    cmd+='  indice_table(' + i + '),';
                    cmd+='  destination(' + destination + '),';
                    cmd+=')))';
                    let plus_cla='';
                    if(nom_du_champ === 'chp_cle_grandeur'){
                        plus_cla=' yy__3';
                    }
                    let nom_du_champ_affiche=nom_du_champ.replace(/fld_/g,'').replace(/chi_/g,'')
                    if(postfix_du_champ !== ''){
                        nom_du_champ_affiche=nom_du_champ_affiche.substr(0,nom_du_champ_affiche.length-postfix_du_champ.length);
                    }
                    /* t+='<button class="yy_b1' + plus_cla + '" rev_clic1="' + cmd + '" style="margin-right:3px;">T' + this.#obj_webs['ordre_des_tables'][i].indice_table + '.' + nom_du_champ + '</button>'; */
                    t+='<button class="yy_b1' + plus_cla + '" rev_clic1="' + cmd + '" style="margin-right:3px;">' + nom_du_champ_affiche + '</button>';
                    tabchamps.push( {
                            "indice_table" : this.#obj_webs['ordre_des_tables'][i].indice_table ,
                            "nom_du_champ" : nom_du_champ ,
                            "non_nulle" : les_champs[id_du_champ].non_nulle ,
                            "espece_du_champ" : this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs'][id_du_champ].espece_du_champ
                        } );
                }
                t+='<hr />';
            }
        }
        var tab_ex=[
            'tous_les_champs()',
            'plus(champ(xxx) , 2)',
            'concat(\'=>\',champ(xxx),\'<=\')',
            'compter(tous_les_champs())',
            'ignorer()',
            '5'
        ];
        if(destination === 'complements'){
            tab_ex.push( 'trier_par((champ(xxx),décroissant()),(champ(xxx),croissant()))' );
            tab_ex.push( ',limité_à(quantité(:quantitee),début(:debut))' );
        }
        for( let i=0 ; i < tab_ex.length ; i++ ){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(ajouter_cette_formule_dans_la_formule(';
            cmd+='  formule(\'' + tab_ex[i].replace( /"/g , '&#34;' ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            cmd+=')))';
            t+='<button class="yy_b1" rev_clic1="' + cmd + '">' + tab_ex[i] + '</button>';
        }
        t+=this.__ig1.__fnt1.boutons_rev3( 'zone_formule' );
        var contenu='';
        if("requete_manuelle" === this.#obj_webs.type_de_requete){
        }else if(("liste_ecran" === this.#obj_webs.type_de_requete
                   || "select" === this.#obj_webs.type_de_requete)
               && tabchamps.length > 0
        ){
            if("conditions" === destination){
                for(let i in tabchamps){
                    /* type_du_champ */
                    if(tabchamps[i].espece_du_champ.substr( 0 , 3 ).toLowerCase() === 'int'
                           || tabchamps[i].espece_du_champ.substr( 0 , 5 ).toLowerCase() === 'float'
                           || tabchamps[i].espece_du_champ.substr( 0 , 6 ).toLowerCase() === 'double'
                           || tabchamps[i].espece_du_champ.substr( 0 , 7 ).toLowerCase() === 'decimal'
                    ){
                        contenu+=CRLF + ' egal(champ(`T' + tabchamps[i].indice_table + '` , `' + tabchamps[i].nom_du_champ + '`), :T' + tabchamps[i].indice_table + '_' + tabchamps[i].nom_du_champ + '),';
                    }else{
                        contenu+=CRLF + ' comme(champ(`T' + tabchamps[i].indice_table + '` , `' + tabchamps[i].nom_du_champ + '`), :T' + tabchamps[i].indice_table + '_' + tabchamps[i].nom_du_champ + '),';
                    }
                }
                contenu='et(' + contenu + CRLF + ')';
            }else if("complements" === destination){
                contenu+='trier_par(' + CRLF + '(champ(`T' + tabchamps[0].indice_table + '` , `' + tabchamps[0].nom_du_champ + '`),décroissant()),' + CRLF + '),' + CRLF + 'limité_à(quantité(:quantitee),début(:debut))';
            }else if("champs_sortie" === destination){
                for(let i in tabchamps){
                    contenu+=CRLF + ' champ(`T' + tabchamps[i].indice_table + '` , `' + tabchamps[i].nom_du_champ + '`),';
                }
            }
        }else if("insert" === this.#obj_webs.type_de_requete){
            if("champs_sortie" === destination && tabchamps.length > 0){
                var i={};
                for(i in tabchamps){
                    contenu+=CRLF + ' affecte(champ(`' + tabchamps[i].nom_du_champ + '`), :' + tabchamps[i].nom_du_champ + '),';
                }
            }
        }else if("update" === this.#obj_webs.type_de_requete && tabchamps.length > 0){
            if("champs_sortie" === destination){
                var i={};
                for(i in tabchamps){
                    contenu+=CRLF + ' affecte(champ(`' + tabchamps[i].nom_du_champ + '`), :n_' + tabchamps[i].nom_du_champ + '),';
                }
            }else if("conditions" === destination){
                var nombre=0;
                var i={};
                for(i in tabchamps){
                    contenu+=CRLF + ' egal(champ(`' + tabchamps[i].nom_du_champ + '`), :c_' + tabchamps[i].nom_du_champ + '),';
                    nombre++;
                }
                if(nombre > 1){
                    contenu='et(' + contenu + CRLF + ')';
                }
            }
        }else if("delete" === this.#obj_webs.type_de_requete && tabchamps.length > 0){
            if("conditions" === destination){
                var nombre=0;
                var i={};
                for(i in tabchamps){
                    contenu+=CRLF + ' egal(champ(`' + tabchamps[i].nom_du_champ + '`), :' + tabchamps[i].nom_du_champ + '),';
                    nombre++;
                }
                if(nombre > 1){
                    contenu='et(' + contenu + CRLF + ')';
                }
            }
        }
        t+='<button class="yy_b1" rev_clic1="m1(n1(__fnt1),f1(formater_le_rev_de_textarea1(zone_source(zone_formule))))" title="formater le source rev" >(😊)</button>';
        t+='<div class="yy_conteneur_txtara">';
        if("insert" === this.#obj_webs.type_de_requete && 'champs_combinaison_insert' === destination && contenu === ''){
            contenu+='(\r\n';
            contenu+='   #(),\r\n';
            contenu+='   utiliser(\r\n';
            contenu+='      champ(T0,fld_attn_fournisseur),\r\n';
            contenu+='   ),\r\n';
            contenu+=')\r\n';
        }else if("update" === this.#obj_webs.type_de_requete && 'champs_combinaison_update' === destination && contenu === ''){
            contenu+='(\r\n';
            contenu+='   #(),\r\n';
            contenu+='   utiliser(\r\n';
            contenu+='      champ(T0,fld_attn_fournisseur),\r\n';
            contenu+='   ),\r\n';
            contenu+=')\r\n';
        }else if("update" === this.#obj_webs.type_de_requete && 'specifites_champs_update' === destination && contenu === ''){
            contenu+='specifites_champs_update(\r\n';
            contenu+='   chp_methode_menu(\r\n';
            contenu+='       #(specifite update 1),\r\n';
            contenu+='       boutons_avant1(var_boutons_avant1),\r\n';
            contenu+='       ajouter_le_div1(\'vv_liste_des_methodes\'),\r\n';
            contenu+='   ),\r\n';
            contenu+=')\r\n';
        }else if("insert" === this.#obj_webs.type_de_requete && 'specifites_champs_insert' === destination && contenu === ''){
            contenu+='specifites_champs_insert(\r\n';
            contenu+='   chp_methode_menu(\r\n';
            contenu+='       #(specifite insert 1),\r\n';
            contenu+='       boutons_avant1(var_boutons_avant1),\r\n';
            contenu+='       ajouter_le_div1(\'vv_liste_des_methodes\'),\r\n';
            contenu+='   ),\r\n';
            contenu+=')\r\n';
        }else if("liste_ecran" === this.#obj_webs.type_de_requete && 'champs_combinaison_liste' === destination && contenu === ''){
            contenu+='(\r\n';
            contenu+='   #(),\r\n';
            contenu+='   entete_liste(\'attn<br />commentaires\'),\r\n';
            contenu+='   format_colonne(\'text-align: center; overflow-wrap: break-word;\'),\r\n';
            contenu+='   format_entete(\'min-width: 24em;\'),\r\n';
            contenu+='   utiliser(\r\n';
            contenu+='      champ(T0,fld_attn_fournisseur),\r\n';
            contenu+='      htm_pref(\'(\'),\r\n';
            contenu+='      htm_clas(\'yy__1\'),\r\n';
            contenu+='      htm_prop(\'color:red;\')\r\n';
            contenu+='      htm_post(\')\')\r\n';
            contenu+='   ),\r\n';
            contenu+='   utiliser(\r\n';
            contenu+='      champ(T0,fld_commentaire_fournisseur),\r\n';
            contenu+='      htm_pref(\'<hr />\'),\r\n';
            contenu+='      htm_prop(\'color:blue;\')\r\n';
            contenu+='   )\r\n';
            contenu+=')\r\n';
        }
        t+='<textarea data-editeur1="rev" id="zone_formule" rows="20" autocorrect="off" autocapitalize="off" spellcheck="false">' + this.__ig1.fi2( contenu ) + '</textarea>';
        t+='</div>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(ajouter_la_formule(';
        cmd+='  destination(' + destination + '),';
        cmd+=')))';
        t+='<button class="yy_b1" rev_clic1="' + cmd + '">ajouter la formule</button>';
        if("insert" === this.#obj_webs.type_de_requete && 'champs_combinaison_insert' === destination){
            t+='Exemple combinaison : <pre>(\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_attn_fournisseur),\r\n';
            t+='   ),\r\n';
            t+=')</pre>\r\n';
        }else if("update" === this.#obj_webs.type_de_requete && 'champs_combinaison_update' === destination){
            t+='Exemple combinaison : <pre>(\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_attn_fournisseur),\r\n';
            t+='   ),\r\n';
            t+=')</pre>\r\n';
        }else if("update" === this.#obj_webs.type_de_requete && 'specifites_champs_update' === destination){
            t+='Exemple specifités : <pre>\r\n';
            t+='   specifites_champs_update(\r\n';
            t+='      chp_methode_menu(\r\n';
            t+='       #(specifite update 2),\r\n';
            t+='       boutons_avant1(var_boutons_avant1),\r\n';
            t+='       ajouter_le_div1(\'vv_liste_des_methodes\'),\r\n';
            t+='      ),\r\n';
            t+='   ),\r\n';
            t+='</pre>\r\n';
        }else if("insert" === this.#obj_webs.type_de_requete && 'specifites_champs_insert' === destination){
            t+='Exemple specifités : <pre>\r\n';
            t+='   specifites_champs_insert(\r\n';
            t+='      chp_methode_menu(\r\n';
            t+='       #(specifite insert 2),\r\n';
            t+='       boutons_avant1(var_boutons_avant1),\r\n';
            t+='       ajouter_le_div1(\'vv_liste_des_methodes\'),\r\n';
            t+='      ),\r\n';
            t+='   ),\r\n';
            t+='</pre>\r\n';
        }else if("liste_ecran" === this.#obj_webs.type_de_requete && 'champs_combinaison_liste' === destination){
            t+='Exemple combinaison : <pre>(\r\n';
            t+='   #(),\r\n';
            t+='   entete_liste(\'attn&lt;br /&gt;commentaires\'),\r\n';
            t+='   format_colonne(\'text-align: center; max-width: 24em;overflow-wrap: break-word;\'),\r\n';
            t+='   format_entete(\'min-width: 24em;\'),\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_attn_fournisseur),\r\n';
            t+='      htm_pref(\'(\'),\r\n';
            t+='      htm_clas(),\r\n';
            t+='      htm_prop(\'color:red;\')\r\n';
            t+='      htm_post(\')\')\r\n';
            t+='   ),\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_commentaire_fournisseur),\r\n';
            t+='      htm_pref(\'&lt;hr /&gt\'),\r\n';
            t+='      htm_prop(\'color:blue;\')\r\n';
            t+='   )\r\n';
            t+=')</pre>\r\n';
        }
        this.__ig1.affiche_sous_fenetre1( t );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    raz_champs_tous( mat , d ){
        if(!confirm( 'Certain ?' )){
            return;
        }
        this.#obj_webs['complements']=[];
        this.#obj_webs['champs_sortie']=[];
        this.#obj_webs['conditions']=[];
        this.__ig1.fermer_la_sous_fenetre();
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    raz_champs_destination1( mat , d ){
        if(!confirm( 'Certain ?' )){
            return;
        }
        let destination='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'destination' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                destination=mat[i + 1][1];
            }
        }
        this.#obj_webs[destination]=[];
        this.__ig1.fermer_la_sous_fenetre();
        this.#mettre_en_stokage_local_et_afficher();
    }
    /*
      =============================================================================================================
    */
    #mettre_en_stokage_local_et_afficher( action_rev=null ){
        this.afficher_les_donnees( action_rev );
    }
    /*
      =============================================================================================================
    */
    enregistrer_la_formule_de_destination( mat , d ){
        let destination='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'destination' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                destination=mat[i + 1][1];
            }
        }
        var zone_formule=document.getElementById( 'zone_formule' );
        var rev_de_la_formule=zone_formule.value;
        var obj=this.__ig1.__rev1.rev_tcm( rev_de_la_formule );
        if(obj.__xst === __xsu){
            if((this.#obj_webs.type_de_requete === 'select'
                       || this.#obj_webs.type_de_requete === 'liste_ecran')
                   && destination === 'champs_sortie'
            ){
                this.#obj_webs.champs_sortie=[{"type_d_element" : 'formule' ,"formule" : rev_de_la_formule}];
            }else if(this.#obj_webs.type_de_requete === 'update' && destination === 'champs_visualisation_update'){
                this.#obj_webs.champs_visualisation_update=[];
                let l01=obj.__xva.length;
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === 'champ' && obj.__xva[i][2] === 'f' && obj.__xva[i][8] === 2 && obj.__xva[i + 1][2] === 'c'){
                        this.#obj_webs.champs_visualisation_update.push( [obj.__xva[i + 1][1],obj.__xva[i + 2][1]] );
                    }
                }
            }else if(this.#obj_webs.type_de_requete === 'insert' && destination === 'champs_combinaison_insert'){
                this.#obj_webs.champs_combinaison_insert=[];
                let l01=obj.__xva.length;
                /* debugger */
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === '' && obj.__xva[i][2] === 'f'){
                        let champs=[];
                        let commentaire_champ_combinaison='';
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] === 'utiliser' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion " + this.__ig1.nl2()});
                                }
                                champs.push( objt.__xva );
                            }else if(obj.__xva[j][1] === '#' && obj.__xva[j][2] === 'f' && obj.__xva[j][8] === 0){
                                commentaire_champ_combinaison=obj.__xva[j][13];
                            }
                        }
                        this.#obj_webs.champs_combinaison_insert.push( {
                                "commentaire_champ_combinaison" : commentaire_champ_combinaison.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) ,
                                "champs" : champs
                            } );
                    }
                }
            }else if(this.#obj_webs.type_de_requete === 'update' && destination === 'champs_combinaison_update'){
                this.#obj_webs.champs_combinaison_update=[];
                let l01=obj.__xva.length;
                /* debugger */
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === '' && obj.__xva[i][2] === 'f'){
                        let champs=[];
                        let commentaire_champ_combinaison='';
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] === 'utiliser' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion " + this.__ig1.nl2()});
                                }
                                champs.push( objt.__xva );
                            }else if(obj.__xva[j][1] === '#' && obj.__xva[j][2] === 'f' && obj.__xva[j][8] === 0){
                                commentaire_champ_combinaison=obj.__xva[j][13];
                            }
                        }
                        this.#obj_webs.champs_combinaison_update.push( {
                                "commentaire_champ_combinaison" : commentaire_champ_combinaison.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) ,
                                "champs" : champs
                            } );
                    }
                }
            }else if(this.#obj_webs.type_de_requete === 'update' && destination === 'specifites_champs_update'){
                this.#obj_webs.specifites_champs_update={};
                let l01=obj.__xva.length;
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === 'specifites_champs_update' && obj.__xva[i][2] === 'f'){
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] !== '' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion specifites_champs_update " + this.__ig1.nl2()});
                                }
                                this.#obj_webs.specifites_champs_update[obj.__xva[j][1]]=objt.__xva;
                            }
                        }
                    }
                }
            }else if(this.#obj_webs.type_de_requete === 'insert' && destination === 'specifites_champs_insert'){
                this.#obj_webs.specifites_champs_insert={};
                let l01=obj.__xva.length;
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === 'specifites_champs_insert' && obj.__xva[i][2] === 'f'){
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] !== '' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion specifites_champs_insert " + this.__ig1.nl2()});
                                }
                                this.#obj_webs.specifites_champs_insert[obj.__xva[j][1]]=objt.__xva;
                            }
                        }
                    }
                }
            }else if(this.#obj_webs.type_de_requete === 'liste_ecran' && destination === 'champs_combinaison_liste'){
                this.#obj_webs.champs_combinaison_liste=[];
                let l01=obj.__xva.length;
                /* debugger */
                for( let i=1 ; i < l01 ; i=obj.__xva[i][12] ){
                    if(obj.__xva[i][1] === '' && obj.__xva[i][2] === 'f'){
                        let champs=[];
                        let entete_liste='';
                        let format_colonne='';
                        let format_entete='';
                        let commentaire_champ_combinaison='';
                        for( let j=i + 1 ; j < l01 ; j=obj.__xva[j][12] ){
                            if(obj.__xva[j][1] === 'utiliser' && obj.__xva[j][2] === 'f'){
                                let objt=this.__ig1.__rev1.m2t( obj.__xva , j );
                                if(objt.__xst !== __xsu){
                                    return({"__xst" : __xer ,"__xme" : "erreur de convertion " + this.__ig1.nl2()});
                                }
                                champs.push( objt.__xva );
                            }else if(obj.__xva[j][1] === 'entete_liste' && obj.__xva[j][2] === 'f' && obj.__xva[j][8] === 1 && obj.__xva[j + 1][2] === 'c'){
                                entete_liste=obj.__xva[j + 1][1];
                            }else if(obj.__xva[j][1] === 'format_colonne' && obj.__xva[j][2] === 'f' && obj.__xva[j][8] === 1 && obj.__xva[j + 1][2] === 'c'){
                                format_colonne=obj.__xva[j + 1][1];
                            }else if(obj.__xva[j][1] === 'format_entete' && obj.__xva[j][2] === 'f' && obj.__xva[j][8] === 1 && obj.__xva[j + 1][2] === 'c'){
                                format_entete=obj.__xva[j + 1][1];
                            }else if(obj.__xva[j][1] === '#' && obj.__xva[j][2] === 'f' && obj.__xva[j][8] === 0){
                                commentaire_champ_combinaison=obj.__xva[j][13];
                            }
                        }
                        this.#obj_webs.champs_combinaison_liste.push( {
                                "commentaire_champ_combinaison" : commentaire_champ_combinaison.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) ,
                                "entete_liste" : entete_liste.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) ,
                                "format_colonne" : format_colonne.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) ,
                                "format_entete" : format_entete.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) ,
                                "champs" : champs
                            } );
                    }
                }
            }else{
                if(!this.#obj_webs[destination]){
                    this.#obj_webs[destination]=[];
                }
                this.#obj_webs[destination]=[{"type_d_element" : 'formule' ,"formule" : rev_de_la_formule}];
            }
            this.__ig1.fermer_la_sous_fenetre();
            this.#mettre_en_stokage_local_et_afficher();
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajouter_cette_formule_dans_la_formule( mat , d ){
        let formule='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'formule' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                formule=mat[i + 1][1].replace( /\\\'/g , '\'' ).replace( /\\\\/g , '\\' );
            }
        }
        var zone_formule=document.getElementById( 'zone_formule' );
        if(this.#deb_selection_dans_formule === -1){
            zone_formule.value=(zone_formule.value + formule) + ',';
        }else{
            var debut=zone_formule.value.substr( 0 , this.#deb_selection_dans_formule );
            var fin=zone_formule.value.substr( this.#deb_selection_dans_formule );
            zone_formule.value=(debut + formule) + ',' + fin;
        }
        zone_formule.focus();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    ajouter_ce_champ_dans_la_formule( mat , d ){
        let nom_du_champ='';
        let nom_de_la_table='';
        let id_bdd=0;
        let indice_table=0;
        let destination='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_bdd' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_bdd=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'nom_du_champ' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_du_champ=mat[i + 1][1];
            }else if(mat[i][1] === 'nom_de_la_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                nom_de_la_table=mat[i + 1][1];
            }else if(mat[i][1] === 'destination' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                destination=mat[i + 1][1];
            }else if(mat[i][1] === 'indice_table' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                indice_table=parseInt( mat[i + 1][1] , 10 );
            }
        }
        var zone_formule=document.getElementById( 'zone_formule' );
        if(this.#deb_selection_dans_formule === -1){
            if(this.#obj_webs.type_de_requete === 'delete'){
                if(destination === 'conditions'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        zone_formule.value=avant + 'egal(champ(`' + nom_du_champ + '`) , :' + nom_du_champ + ')' + apres;
                    }else{
                        zone_formule.value=zone_formule.value + 'egal(champ(`' + nom_du_champ + '`) , :' + nom_du_champ + '))';
                    }
                }
            }else if(this.#obj_webs.type_de_requete === 'update'){
                if(destination === 'conditions'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        zone_formule.value=avant + 'egal(champ(`' + nom_du_champ + '`) , :c_' + nom_du_champ + ')' + apres;
                    }else{
                        zone_formule.value=zone_formule.value + 'egal(champ(`' + nom_du_champ + '`) , :c_' + nom_du_champ + ')';
                    }
                }else if(destination === 'champs_visualisation_update'){
                    zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                }else if(destination === 'champs_combinaison_liste'){
                    zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                }else if(destination === 'champs_combinaison_insert'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        let a_inserer='utiliser(champ(`T' + indice_table + '` , `' + nom_du_champ + '`))';
                        zone_formule.value=avant + a_inserer + apres;
                        this.derniere_zone_editee.selectionStart=this.__ig1.position_dans_la_derniere_zone_editee+a_inserer.length;
                        
                    }else{
                        zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                    }
                }else if(destination === 'champs_combinaison_update'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        let a_inserer='utiliser(champ(`T' + indice_table + '` , `' + nom_du_champ + '`))';
                        zone_formule.value=avant + a_inserer + apres;
                        this.__ig1.derniere_zone_editee.selectionStart=this.__ig1.position_dans_la_derniere_zone_editee+a_inserer.length;
                        this.__ig1.derniere_zone_editee.selectionEnd=this.__ig1.derniere_zone_editee.selectionStart;
                        this.__ig1.position_dans_la_derniere_zone_editee=this.__ig1.derniere_zone_editee.selectionStart;
                    }else{
                        zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                    }
                }else if(destination === 'specifites_champs_update'){
                    debugger;
                    /*
                      if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                      let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                      let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                      zone_formule.value=avant + 'utiliser(champ(`T' + indice_table + '` , `' + nom_du_champ + '`))' + apres;
                      }else{
                      zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                      }
                    */
                }else if(destination === 'specifites_champs_insert'){
                    debugger;
                }else{
                    zone_formule.value=zone_formule.value + 'affecte(champ(`' + nom_du_champ + '`) , :n_' + nom_du_champ + ')';
                }
            }else if(this.#obj_webs.type_de_requete === 'insert'){
                zone_formule.value=zone_formule.value + 'affecte(champ(`' + nom_du_champ + '`) , :' + nom_du_champ + '),';
            }else if(this.#obj_webs.type_de_requete === 'liste_ecran'){
                if(destination === 'conditions'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        zone_formule.value=avant + 'egal(champ(`T' + indice_table + '` , `' + nom_du_champ + '`) , :T' + indice_table + '_' + nom_du_champ + ')' + apres;
                    }else{
                        zone_formule.value=zone_formule.value + 'egal(champ(`T' + indice_table + '` , `' + nom_du_champ + '`) , :T' + indice_table + '_' + nom_du_champ + ')';
                    }
                }else if(destination === 'champs_combinaison_liste'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        let a_inserer='champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                        zone_formule.value=avant + a_inserer + apres;
                        zone_formule.selectionStart=avant.length + a_inserer.length;
                        zone_formule.selectionEnd=avant.length + a_inserer.length;
                    }else{
                        zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`)';
                    }
                }else{
                    zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`),';
                }
            }else if(this.#obj_webs.type_de_requete === 'select'){
                if(destination === 'conditions'){
                    if(this.__ig1.derniere_zone_editee && this.__ig1.derniere_zone_editee.id === 'zone_formule'){
                        let avant=zone_formule.value.substr( 0 , this.__ig1.position_dans_la_derniere_zone_editee );
                        let apres=zone_formule.value.substr( this.__ig1.position_dans_la_derniere_zone_editee );
                        let a_inserer='egal(champ(`T' + indice_table + '` , `' + nom_du_champ + '`) , :T' + indice_table + '_' + nom_du_champ + ')';
                        zone_formule.value=avant + a_inserer + apres;
                        zone_formule.selectionStart=avant.length + a_inserer.length;
                        zone_formule.selectionEnd=avant.length + a_inserer.length;
                    }else{
                        zone_formule.value=zone_formule.value + 'egal(champ(`T' + indice_table + '` , `' + nom_du_champ + '`) , :T' + indice_table + '_' + nom_du_champ + ')';
                    }
                }else{
                    zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`),';
                }
            }else{
                zone_formule.value=zone_formule.value + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`),';
            }
        }else{
            var debut=zone_formule.value.substr( 0 , this.#deb_selection_dans_formule );
            var fin=zone_formule.value.substr( this.#deb_selection_dans_formule );
            if(this.#obj_webs.type_de_requete === 'update'){
                zone_formule.value=debut + 'affecte( champ( `' + nom_du_champ + '`) , :n_' + nom_du_champ + '),' + fin;
            }else if(this.#obj_webs.type_de_requete === 'insert'){
                zone_formule.value=debut + 'affecte(champ( `' + nom_du_champ + '`) , :' + nom_du_champ + '),' + fin;
            }else{
                zone_formule.value=debut + 'champ(`T' + indice_table + '` , `' + nom_du_champ + '`),' + fin;
            }
        }
        zone_formule.focus();
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    modifier_la_formule_de_destination( mat , d ){
        /* ind , destination ]{ */
        let destination='';
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'destination' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                destination=mat[i + 1][1];
            }
        }
        this.#deb_selection_dans_formule=-1;
        var t='';
        t+='<h1>modifier une formule</h1>';
        if(this.#obj_webs['ordre_des_tables'].length > 0){
            var i=0;
            for( i=0 ; i < this.#obj_webs['ordre_des_tables'].length ; i++ ){
                var elem=this.#obj_webs['ordre_des_tables'][i];
                var id_du_champ={};
                let ind_tbl=0;
                let ind_tbl_prec=0;
                for(id_du_champ in this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs']){
                    let ch_nom_champ=this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs'][id_du_champ].nom_du_champ;
                    ind_tbl=parseInt( this.#obj_webs['ordre_des_tables'][i].indice_table , 0 );
                    if(ind_tbl !== ind_tbl_prec){
                        t+='<hr />';
                        ind_tbl_prec=ind_tbl;
                    }
                    var cmd='';
                    let clss_du_champ='';
                    if(ch_nom_champ === 'chp_cle_grandeur'){
                        clss_du_champ=' yy__3';
                    }
                    cmd+='m1(n1(' + this.moi + '),f1(ajouter_ce_champ_dans_la_formule(';
                    cmd+='  nom_du_champ(' + this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs'][id_du_champ].nom_du_champ + '),';
                    cmd+='  nom_de_la_table(' + elem.nom_de_la_table + '),';
                    cmd+='  id_bdd(' + elem.id_bdd + '),';
                    cmd+='  indice_table(' + this.#obj_webs['ordre_des_tables'][i].indice_table + '),';
                    cmd+='  destination(' + destination + '),';
                    cmd+=')))';
                    t+='<button class="yy_b1 ' + clss_du_champ + '" rev_clic1="' + cmd + '">+T' + ind_tbl + '.' + ch_nom_champ + '</button>\n';
                }
            }
        }
        var tab_ex=['tous_les_champs()','plus(champ(xxx) , 2)','concat(\'=>\',champ(xxx),\'<=\')','compter(tous_les_champs())','xxx'];
        if(destination === 'complements'){
            tab_ex.push( 'trier_par((champ(xxx),décroissant()),(champ(xxx),croissant()))' );
            tab_ex.push( ',limité_à(quantité(:quantitee),début(:debut))' );
        }
        if(destination === 'champs_visualisation_update'){
            tab_ex=[];
        }
        for( let i=0 ; i < tab_ex.length ; i++ ){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(ajouter_cette_formule_dans_la_formule(';
            cmd+='  formule(\'' + tab_ex[i].replace( /"/g , '&#34;' ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\'),';
            cmd+=')))';
            t+='<button class="yy_b1" rev_clic1="' + cmd + '">' + tab_ex[i] + '</button>';
        }
        t+='<div>egal,diff,comme,sup,supegal,inf,infegal,dans,est,n_est_pas,pas_comme,equivalent,pas_equivalent</div>';
        t+='<div style="display:flex;">\r\n';
        t+=this.__ig1.__fnt1.boutons_rev3( 'zone_formule' );
        t+='</div>\r\n';
        t+='<div class="yy_conteneur_txtara">';
        t+='<textarea id="zone_formule" data-editeur1="rev" rows="20" autocorrect="off" autocapitalize="off" spellcheck="false">';
        let t2='';
        if(destination === 'champs_visualisation_update'){
            contenu=document.getElementById( 'vv_les_champs_visualisation_update' ).innerHTML;
            t2+=contenu.replace( /</g , '&lt' ).replace( />/g , '&gt' );
        }else if(destination === 'champs_combinaison_insert'){
            contenu=document.getElementById( 'vv_champs_combinaison_insert' ).innerHTML;
            t2+=contenu.replace( /</g , '&lt' ).replace( />/g , '&gt' );
        }else if(destination === 'champs_combinaison_update'){
            contenu=document.getElementById( 'vv_champs_combinaison_update' ).innerHTML;
            t2+=contenu.replace( /</g , '&lt' ).replace( />/g , '&gt' );
        }else if(destination === 'specifites_champs_update'){
            contenu=document.getElementById( 'vv_specifites_champs_update' ).innerHTML;
            t2+=contenu.replace( /</g , '&lt' ).replace( />/g , '&gt' );
        }else if(destination === 'specifites_champs_insert'){
            contenu=document.getElementById( 'vv_specifites_champs_insert' ).innerHTML;
            t2+=contenu.replace( /</g , '&lt' ).replace( />/g , '&gt' );
        }else if(destination === 'champs_combinaison_liste'){
            contenu=document.getElementById( 'vv_champs_combinaison_liste' ).innerHTML;
            t2+=contenu.replace( /</g , '&lt' ).replace( />/g , '&gt' );
        }else if((this.#obj_webs.type_de_requete === 'select'
                   || this.#obj_webs.type_de_requete === 'liste_ecran'
                   || this.#obj_webs.type_de_requete === 'update'
                   || this.#obj_webs.type_de_requete === 'insert')
               && destination === 'champs_sortie'
        ){
            var contenu='';
            for( let i=0 ; i < this.#obj_webs.champs_sortie.length ; i++ ){
                if(contenu !== ''){
                    contenu+=',';
                }
                if(this.#obj_webs.champs_sortie[i].type_d_element === 'champ'){
                    if(this.#obj_webs.type_de_requete === 'insert'){
                        /* contenu+='affecte(champ(`' + this.#obj_webs.champs_sortie[i].nom_du_champ + '` , :'+this.#obj_webs.champs_sortie[i].nom_du_champ+'))'; */
                        contenu+='affecte(champ(`' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`) , :' + this.#obj_webs.champs_sortie[i].nom_du_champ + ')';
                    }else if(this.#obj_webs.type_de_requete === 'update'){
                        contenu+='champ(`' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`)';
                    }else{
                        contenu+='champ(`T' + this.#obj_webs.champs_sortie[i].indice_table + '` , `' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`)';
                    }
                }else if(this.#obj_webs.champs_sortie[i].type_d_element === 'constante'){
                    contenu+=this.__ig1.__rev1.ma_constante( this.#obj_webs.champs_sortie[i].constante );
                }else if(this.#obj_webs.champs_sortie[i].type_d_element === 'formule'){
                    contenu+=this.#obj_webs.champs_sortie[i].formule;
                }
            }
            contenu=contenu.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' );
            var matriceFonction=this.__ig1.__rev1.rev_tm( contenu );
            if(matriceFonction.__xst === __xsu){
                let obj1=this.__ig1.__rev1.matrice_vers_source_rev1( matriceFonction.__xva , 0 , true , 1 );
                if(obj1.__xst === __xsu){
                    t2+=obj1.__xva;
                }else{
                    t2+=contenu;
                }
            }else{
                t2+=contenu;
            }
        }else{
            if(this.#obj_webs[destination].hasOwnProperty( '0' ) && this.#obj_webs[destination]['0'].hasOwnProperty( 'formule' )){
                let contenu=this.#obj_webs[destination][0].formule.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' );
                var matriceFonction=this.__ig1.__rev1.rev_tm( contenu );
                if(matriceFonction.__xst === __xsu){
                    let obj1=this.__ig1.__rev1.matrice_vers_source_rev1( matriceFonction.__xva , 0 , true , 1 );
                    if(obj1.__xst === __xsu){
                        t2+=obj1.__xva;
                    }else{
                        t2+=contenu;
                    }
                }else{
                    t2+=contenu;
                }
            }
        }
        let objt=this.__ig1.__rev1.t2m2t( t2 );
        if(objt.__xst === __xsu){
            t+=objt.__xva;
        }else{
            t+=t2;
        }
        t+='</textarea></div>';
        if('champs_combinaison_update' === destination || 'champs_combinaison_insert' === destination){
            t+='<pre>\r\n';
            t+='(\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_attn_fournisseur),\r\n';
            t+='   )\r\n';
            t+=')\r\n';
            t+='</pre>\r\n';
        }else if('specifites_champs_update' === destination){
            t+='<pre>\r\n';
            t+='specifites_champs_update(\r\n';
            t+='   chp_methode_menu(\r\n';
            t+='      #(specifite update 3),\r\n';
            t+='      boutons_avant1(var_boutons_avant1),\r\n';
            t+='      ajouter_le_div1(\'vv_liste_des_methodes\')\r\n';
            t+='   )\r\n';
            t+=')\r\n';
            t+='</pre>\r\n';
        }else if('specifites_champs_insert' === destination){
            t+='<pre>\r\n';
            t+='specifites_champs_insert(\r\n';
            t+='   chp_methode_menu(\r\n';
            t+='      #(specifite insert 3),\r\n';
            t+='      boutons_avant1(var_boutons_avant1),\r\n';
            t+='      ajouter_le_div1(\'vv_liste_des_methodes\')\r\n';
            t+='   )\r\n';
            t+=')\r\n';
            t+='</pre>\r\n';
        }else if('champs_combinaison_liste' === destination){
            t+='<pre>\r\n';
            t+='(\r\n';
            t+='   entete_liste(\'attn&lt;br />commentaires\'),\r\n';
            t+='   format_colonne(\'text-align: center; overflow-wrap: break-word;\'),\r\n';
            t+='   format_entete(\'min-width: 24em;\'),\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_attn_fournisseur),\r\n';
            t+='      htm_pref(\'(\'),\r\n';
            t+='      htm_clas(\'yy__1\'),\r\n';
            t+='      htm_prop(\'color:red;\')\r\n';
            t+='      htm_post(\')\')\r\n';
            t+='   ),\r\n';
            t+='   utiliser(\r\n';
            t+='      champ(T0,fld_commentaire_fournisseur),\r\n';
            t+='      htm_pref(\'&lt;hr />\'),\r\n';
            t+='      htm_prop(\'color:blue;\')\r\n';
            t+='   )\r\n';
            t+=')\r\n';
            t+='</pre>\r\n';
        }
        t+='<br />';
        t+='<button class="yy_b1 yy__1" rev_clic1="m1(n1(' + this.moi + '),f1(enregistrer_la_formule_de_destination(destination(' + destination + '))))">modifier la formule</button>';
        this.__ig1.affiche_sous_fenetre1( t );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    #transformer_requete_en_fonction_js2( type_de_requete , obj3 , id_requete_en_base , matrice_requete ){
        /* rien ici */
    }
    /*
      =============================================================================================================
    */
    aller_a_generer_le_programme1( mat , d ){
        let nom_de_la_table=document.getElementById( 'chp_table_reference_requete' ).value;
        let chi_id_basedd=0;
        for(let i in this.#obj_webs['bases']){
            if(this.#obj_webs['bases'][i].selectionne === true){
                chi_id_basedd=i;
                break;
            }
        }
        if(nom_de_la_table !== '' && chi_id_basedd > 0){
            let tm1='m1(n1(x_ecran_generer_programmes1),f1(entree_module(chi_id_basedd(' + chi_id_basedd + '),nom_de_la_table(\'' + nom_de_la_table + '\'))))';
            let omat1=this.__ig1.__rev1.rev_tm( tm1 );
            this.__ig1.__xac( omat1.__xva , 0 );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    transform_source_rev_vers_sql( source_rev , id_requete ){
        /*
          var tableau1=this.__ig1.__rev1.txt_en_tableau(source_rev);
          var obj1=functionToArray2(tableau1.__xva,false,true,'');
        */
        var obj1=this.__ig1.__rev1.rev_tm( source_rev );
        if(obj1.__xst !== __xsu){
            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2() + ''} ));
        }
        let matrice_requete=obj1.__xva;
        var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
        if(obj2.__xst !== __xsu){
            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"__xme" : this.__ig1.__rev1.nl2() + 'conversion en sql '} ));
        }
        obj2.__xva=obj2.__xva.replace( /\/\* ==========DEBUT DEFINITION=========== \*\//g , '' );
        if(obj2.__xva.indexOf( 'WHERE ' ) >= 0){
            var str1=obj2.__xva.substr( 0 , obj2.__xva.indexOf( 'WHERE ' ) );
            var str2=obj2.__xva.substr( obj2.__xva.indexOf( 'WHERE ' ) );
            str2=str2.replace( / AND/g , CRLF + '   AND' );
            if(str2.indexOf( 'ORDER BY ' ) >= 0){
                str2=str2.replace( /ORDER BY /g , CRLF + 'ORDER BY' );
            }
            if(str2.indexOf( 'LIMIT ' ) >= 0){
                str2=str2.replace( /LIMIT /g , CRLF + 'LIMIT ' );
            }
            obj2.__xva=str1 + str2;
        }
        var obj3=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {
             /*  */
            "au_format_programme" : true ,
            "inclure_le_prefixe_de_la_base_devant_la_table" : this.#obj_webs.inclure_le_prefixe_de_la_base_devant_la_table
        } );
        if(obj3.__xst !== __xsu){
            return(this.__ig1.ajoute_message( {"__xst" : __xer ,"source_sql" : obj2.__xva ,"message" : this.__ig1.__rev1.nl2() + 'conversion en sql '} ));
        }
        for( let i=0 ; i < obj3.tableau_des_tables_utilisees.length ; i++ ){
            var base={};
            for(base in this.#obj_webs.bases){
                if(base === obj3.tableau_des_tables_utilisees[i].base){
                    var table={};
                    for(table in this.#obj_webs.bases[base].tables){
                        if(table === obj3.tableau_des_tables_utilisees[i].table){
                            obj3.tableau_des_tables_utilisees[i].champs=this.#obj_webs.bases[base].tables[table].champs;
                            break;
                        }
                    }
                }
            }
        }
        let obj5=this._rev_de_sql_vers_js1.transformer_requete_en_fonction_js1( this.#obj_webs.type_de_requete , obj3 , id_requete , obj1.__xva );
        if(obj5.__xst === __xsu){
            return({
                    "__xst" : __xsu ,
                    "source_sql" : obj2.__xva ,
                    "source_js" : obj5.__xva ,
                    "matrice_requete" : matrice_requete ,
                    "chp_table_reference_requete" : obj5.chp_table_reference_requete ,
                    "che_base_reference_requete" : obj5.che_base_reference_requete ,
                    "table_reference" : obj5.table_reference ,
                    "base_reference" : obj5.base_reference
                });
        }else{
            return obj5;
        }
    }
    /*
      =============================================================================================================
    */
    transform_textarea_rev_vers_sql( mat , d ){
        let txtarea_source='';
        let txtarea_dest='';
        let id_requete=0;
        let effacer_la_pile_des_messages=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_requete' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_requete=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'txtarea_source' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                txtarea_source=mat[i + 1][1];
            }else if(mat[i][1] === 'txtarea_dest' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                txtarea_dest=mat[i + 1][1];
            }else if(mat[i][1] === 'effacer_la_pile_des_messages' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                effacer_la_pile_des_messages=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(effacer_la_pile_des_messages === 1){
            this.__ig1.supprimer_les_messages();
        }
        this.__ig1.masquer_la_zone_message( '' );
        let requete_rev=document.getElementById( txtarea_source ).value;
        var obj1=this.transform_source_rev_vers_sql( requete_rev , id_requete );
        if(obj1.__xst === __xsu){
            document.getElementById( txtarea_dest ).value=obj1.source_sql;
            document.getElementById( 'js1_de_la_requete' ).value=obj1.source_js;
            if(document.getElementById( 'chp_table_reference_requete' ).value === ''){
                document.getElementById( 'chp_table_reference_requete' ).value=obj1.table_reference;
            }
            if(document.getElementById( 'che_base_reference_requete' ).value === ''){
                debugger;
                document.getElementById( 'che_base_reference_requete' ).value=obj1.che_base_reference_requete;
            }
        }else{
            return obj1;
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    afficher_les_donnees( action_rev=null ){
        try{
            this.#div_de_travail=document.getElementById( 'div_de_travail' );
        }catch(e){
            return;
        }
        var rev_initial=document.getElementById( 'vv_zone_rev_01' );
        this.#div_de_travail.innerHTML='';
        var t='';
        var champs_affiches=false;
        t+='<div>';
        t+='type de requête : ';
        t+='<select id="type_de_requete" rev_change1="' + 'm1(n1(' + this.moi + '),f1(maj_type_de_requete(nom_zone(type_de_requete))))' + '">';
        t+='<option value="liste_ecran"     ' + (this.#obj_webs.type_de_requete === 'liste_ecran' ? ( ' selected="true"' ) : ( '' )) + '>liste_ecran</option>';
        t+='<option value="select"           ' + (this.#obj_webs.type_de_requete === 'select' ? ( ' selected="true"' ) : ( '' )) + '>select</option>';
        t+='<option value="insert"           ' + (this.#obj_webs.type_de_requete === 'insert' ? ( ' selected="true"' ) : ( '' )) + '>insert</option>';
        t+='<option value="update"           ' + (this.#obj_webs.type_de_requete === 'update' ? ( ' selected="true"' ) : ( '' )) + '>update</option>';
        t+='<option value="delete"           ' + (this.#obj_webs.type_de_requete === 'delete' ? ( ' selected="true"' ) : ( '' )) + '>delete</option>';
        t+='<option value="requete_manuelle" ' + (this.#obj_webs.type_de_requete === 'requete_manuelle' ? ( ' selected="true"' ) : ( '' )) + '>requete_manuelle</option>';
        t+='</select>';
        t+=' ';
        if(this.#obj_webs.type_de_requete === 'delete'){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_ne_pas_tester_les_dependances_de_suppression(';
            cmd+=' nom_zone(vv_ne_pas_tester_les_dependances_de_suppression),';
            cmd+=')))';
            t+='  ';
            t+='<div style="display:inline-block;border:1px var(--c_coul_fond5) solid;padding:1px;">';
            t+='<span title="ne pas tester les dependances de suppression"><div class="yy_svg0">' + this.__ig1.les_svg.ensemble_vide + '</div> dependances des suppression : ';
            t+='<input  id="vv_ne_pas_tester_les_dependances_de_suppression" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.ne_pas_tester_les_dependances_de_suppression === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
            t+='</div>';
            /*  */
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_ne_pas_exclure_les_id_a_ne_pas_supprimer(';
            cmd+=' nom_zone(vv_ne_pas_exclure_les_id_a_ne_pas_supprimer),';
            cmd+=')))';
            t+='  ';
            t+='<div style="display:inline-block;border:1px var(--c_coul_fond5) solid;padding:1px;">';
            t+='<span title="ne pas exclure les id a ne pas supprimer"><div class="yy_svg0">' + this.__ig1.les_svg.ensemble_vide + '</div> les id a ne pas supprimer : ';
            t+='<input  id="vv_ne_pas_exclure_les_id_a_ne_pas_supprimer" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.ne_pas_exclure_les_id_a_ne_pas_supprimer === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
            t+='</div>';
        }else{
            t+='<input style="display:none;" id="vv_tester_les_dependances" type="checkbox" checked="false" />';
            t+='<input style="display:none;" id="vv_ne_pas_tester_les_dependances_de_suppression" type="checkbox" checked="false" />';
            t+='<input style="display:none;" id="vv_ne_pas_exclure_les_id_a_ne_pas_supprimer" type="checkbox" checked="false" />';
        }
        if(this.#obj_webs.type_de_requete === 'update'){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_ne_pas_traiter_la_maj_ts_modification(';
            cmd+=' nom_zone(vv_ne_pas_traiter_la_maj_ts_modification),';
            cmd+=')))';
            t+=' ne_pas_traiter_la_maj_ts_modification';
            t+='<input  id="vv_ne_pas_traiter_la_maj_ts_modification" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.ne_pas_traiter_la_maj_ts_modification === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_ne_pas_traiter_le_numero_de_revision(';
            cmd+=' nom_zone(vv_ne_pas_traiter_le_numero_de_revision),';
            cmd+=')))';
            t+=' ne_pas_traiter_le_numero_de_revision';
            t+='<input  id="vv_ne_pas_traiter_le_numero_de_revision" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.ne_pas_traiter_le_numero_de_revision === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
        }else{
            t+='<input style="display:none;" id="vv_ne_pas_traiter_la_maj_ts_modification" type="checkbox" checked="false" />';
            t+='<input style="display:none;" id="vv_ne_pas_traiter_le_numero_de_revision" type="checkbox" checked="false" />';
        }
        if(this.#obj_webs.type_de_requete === 'insert'){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_ne_pas_traiter_la_maj_ts_creation(';
            cmd+=' nom_zone(vv_ne_pas_traiter_la_maj_ts_creation),';
            cmd+=')))';
            t+=' ne_pas_traiter_la_maj_ts_creation';
            t+='<input  id="vv_ne_pas_traiter_la_maj_ts_creation" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.ne_pas_traiter_la_maj_ts_creation === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_insert_brut(';
            cmd+=' nom_zone(vv_insert_brut),';
            cmd+=')))';
            t+=' insert_brut';
            t+='<input  id="vv_insert_brut" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.insert_brut === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
        }else{
            t+='<input style="display:none;" id="vv_ne_pas_traiter_la_maj_ts_creation" type="checkbox" checked="false" />';
            t+='<input style="display:none;" id="vv_insert_brut" type="checkbox" checked="false" />';
        }
        if(this.#obj_webs.type_de_requete === 'insert'
               || this.#obj_webs.type_de_requete === 'select'
               || this.#obj_webs.type_de_requete === 'liste_ecran'
        ){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(maj_inclure_le_prefixe_de_la_base_devant_la_table(';
            cmd+=' nom_zone(vv_inclure_le_prefixe_de_la_base_devant_la_table),';
            cmd+=')))';
            t+=' inclure_le_prefixe_de_la_base_devant_la_table';
            t+='<input  id="vv_inclure_le_prefixe_de_la_base_devant_la_table" type="checkbox" rev_clic1="' + cmd + '" ' + (this.#obj_webs.inclure_le_prefixe_de_la_base_devant_la_table === 1 ? ( ' checked="true" ' ) : ( '' )) + ' />';
        }else{
            t+='<input style="display:none;" id="vv_inclure_le_prefixe_de_la_base_devant_la_table" type="checkbox" checked="false" />';
        }
        t+='</div>';
        t+='<table border="0" style="max-width:100%;border: 1px #909090 solid;border-collapse: collapse;">';
        var la_class_de_la_base='';
        var la_classe_de_la_table='';
        var ind={};
        for(ind in this.#obj_webs['bases']){
            t+='<tr>';
            t+='<td style="width:6em;border: 1px #909090 solid;border-collapse: collapse;">';
            la_class_de_la_base='';
            if(this.#obj_webs['bases'][ind].selectionne === true){
                la_class_de_la_base='yy__1';
            }
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(selectionner_ou_deselectionner_cette_base(';
            cmd+=' chi_id_basedd(' + this.#obj_webs['bases'][ind].chi_id_basedd + ')';
            cmd+=')))';
            t+='<button class="yy_b1 ' + la_class_de_la_base + '" rev_clic1="' + cmd + '">bdd_' + this.#obj_webs['bases'][ind].chi_id_basedd + '</button>';
            t+='</td>';
            if(la_class_de_la_base !== ''){
                t+='<td style="border: 1px #909090 solid;border-collapse: collapse;">';
                var nom_de_la_table={};
                for(nom_de_la_table in this.#obj_webs['bases'][ind]['tables']){
                    la_classe_de_la_table='';
                    if(this.#obj_webs['bases'][ind]['tables'][nom_de_la_table].active === true){
                        la_classe_de_la_table='yy__3';
                    }
                    if(nom_de_la_table === 'tbl_grandeurs'){
                        la_classe_de_la_table=' yy__3';
                    }
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(selectionner_ou_deselectionner_cette_table(';
                    cmd+='  id_bdd(' + ind + '),';
                    cmd+='  nom_de_la_table(' + nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
                    cmd+='  selectionner(1),';
                    cmd+='  indice_table(' + ind + '),';
                    cmd+=')))';
                    t+='<button class="yy_b1 ' + la_classe_de_la_table + '" rev_clic1="' + cmd + '" style="margin-right:3px;">' + nom_de_la_table.replace(/tbl_/g,'')  + '</button>';
                }
                t+='</td>';
            }
            t+='</tr>';
        }
        t+='</table>';
        var ind={};
        for(ind in this.#obj_webs['bases']){
            var la_class='';
            if(this.#obj_webs['bases'][ind].selectionne === true){
                la_class='yyinfo';
            }
        }
        let base_de_reference=0;
        /* id_bdd */
        /* t+='<hr />'; */
        let jointure_gauche_selectionnee=false;
        if(this.#obj_webs['ordre_des_tables'].length > 0){
            t+='<table border="0" id="ordre_des_tables" style="max-width:100%;border: 1px #909090 solid;border-collapse: collapse;">';
            for( let i=0 ; i < this.#obj_webs['ordre_des_tables'].length ; i++ ){
                var elem=this.#obj_webs['ordre_des_tables'][i];
                let prefix_numerique_table=parseInt( elem.alias_de_la_table.substr( 1 ) , 10 );
                t+='<tr>';
                t+='<td style="width:10em;column-wrap: wrap;text-wrap-mode: wrap;border: 1px #909090 solid;border-collapse: collapse;">';
                if(base_de_reference === 0){
                    base_de_reference=elem.id_bdd;
                }
                t+=elem.id_bdd + ' <div style="display:inline-block;max-width:100px;overflow-wrap: break-word;">' + elem.nom_de_la_table + '</div>';
                /* t+='T' + this.#obj_webs['ordre_des_tables'][i].indice_table; */
                t+=isNaN( prefix_numerique_table ) ? ( '' ) : ( 'T' + prefix_numerique_table );
                var cmd='';
                cmd+='m1(n1(' + this.moi + '),f1(selectionner_ou_deselectionner_cette_table(';
                cmd+=' id_bdd(' + elem.id_bdd + '),';
                cmd+=' nom_de_la_table(' + elem.nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
                cmd+=' selectionner(0),';
                cmd+=' indice_table(' + i + '),';
                cmd+=' prefix_numerique_table(' + prefix_numerique_table + '),';
                cmd+=' alias_de_la_table(' + elem.alias_de_la_table + '),';
                cmd+=')))';
                t+='<button class="yy_b1 yy__0" rev_clic1="' + cmd + '" title="retirer">-</button>';
                t+='<br />';
                if(i > 0){
                    /* t+='<td>'; */
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(changer_la_jointure(ind(' + i + '),nom_zone(type_de_jointure_' + i + '))))';
                    t+='<select id="type_de_jointure_' + i + '" rev_change1="' + cmd + '" >';
                    t+='<option ' + (this.#obj_webs['ordre_des_tables'][i].jointure === 'jointure_croisée' ? ( ' selected="true" ' ) : ( '' )) + ' value="jointure_croisée" >jointure croisée</option>';
                    t+='<option ';
                    if(this.#obj_webs['ordre_des_tables'][i].jointure === 'jointure_gauche'){
                        jointure_gauche_selectionnee=true;
                        t+=' selected="true" ';
                    }
                    t+=' value="jointure_gauche"  >jointure gauche</option>';
                    t+='</select>';
                    if(action_rev !== null){
                        if(action_rev.indexOf( 'changer_la_jointure(type_de_jointure_' + i + ')' ) >= 0){
                            if(this.#obj_webs['ordre_des_tables'][i].jointure === 'jointure_gauche'){
                                setTimeout( ( par ) => {
                                        /*
                                          quand on fait passer le type je jointure à jointure_gauche, on active
                                          le bouton radio
                                        */
                                        document.getElementById( 'champs_selectionnes_0_' + par.num + '' ).click();
                                    } , 20 , {"num" : i} );
                            }
                        }
                    }
                    /* t+='</td>'; */
                }else{
                    /* t+='<td>table_reference</td>'; */
                    t+='table_reference';
                }
                t+='</td>';
                /*
                  liste des champs de la table
                */
                t+='<td style="border: 1px #909090 solid;border-collapse: collapse;">';
                t+='<div style="height:6em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;">';
                var id_du_champ={};
                for(id_du_champ in this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs']){
                    let Tn='';
                    if(this.#globale_type_requete === 'insert'
                           || this.#globale_type_requete === 'update'
                           || this.#globale_type_requete === 'delete'
                    ){
                    }else{
                        if(!isNaN( prefix_numerique_table )){
                            Tn='T' + prefix_numerique_table;
                        }
                    }
                    /* for(id_du_champ in  this.#obj_webs.tableau_des_bases_tables_champs[elem.id_bdd][elem.nom_de_la_table]['champs']){ */
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(selectionner_ce_champ(';
                    let nom_du_champ=this.#obj_webs['bases'][elem.id_bdd]['tables'][elem.nom_de_la_table]['champs'][id_du_champ].nom_du_champ;
                    cmd+='  nom_du_champ(' + nom_du_champ.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
                    cmd+='  nom_de_la_table(' + elem.nom_de_la_table.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '),';
                    cmd+='  id_bdd(' + elem.id_bdd + '),';
                    cmd+='  indice_table(' + i + '),';
                    cmd+='  Tn(' + Tn + '),';
                    cmd+='  prefix_numerique_table(' + prefix_numerique_table + '),';
                    cmd+=')))';
                    let cls_btn='';
                    if(nom_du_champ === 'chp_cle_grandeur'){
                        cls_btn=' yy__3';
                    }
                    t+='<button class="yy_b1' + cls_btn + '" rev_clic1="' + cmd + '" style="margin-right:3px;">' + (isNaN( prefix_numerique_table ) ? ( '' ) : ( 'T' + prefix_numerique_table + '.' )) + nom_du_champ + '</button>';
                }
                t+='</div>';
                t+='</td>';
                /*
                  liens pour la jointure gauche
                */
                /*
                  if(prefix_numerique_table === 10){
                  debugger
                  }
                */
                t+='<td style="width:100px">';
                /* ;border: 1px #909090 solid;border-collapse: collapse; */
                if(this.#obj_webs['ordre_des_tables'][i].jointure === 'jointure_gauche'){
                    t+='ON:';
                    /*
                      le premier radio
                    */
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(selectionner_champs_destination1(';
                    cmd+=' indice_table(' + i + ')';
                    cmd+=' nom_zone(type_de_jointure)';
                    cmd+=' gauche_0_droite_1(0)';
                    cmd+=' id(\'champs_selectionnes_0_' + i + '\')';
                    cmd+=' champs_selectionnes(champs_jointure_gauche)';
                    cmd+=' prefix_numerique_table(' + prefix_numerique_table + ')';
                    cmd+=')))';
                    t+='<input type="radio" name="champs_selectionnes" ';
                    t+=' rev_clic1="' + cmd + '" ';
                    t+=' id="champs_selectionnes_0_' + i + '" ';
                    var chacked='';
                    if(this.#obj_webs.nom_zone_cible === 'champs_jointure_gauche'
                           && this.#obj_webs.indice_table_pour_jointure_gauche === i
                           && this.#obj_webs.gauche_0_droite_1 === 0
                    ){
                        chacked=' checked="true" ';
                    }
                    t+=' value="champs_sortie" ' + chacked + '/>';
                    /*
                      le nom du premier champ 
                    */
                    if(this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche
                           && this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.hasOwnProperty( 'champ_table_mere' )
                           && this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.champ_table_mere !== null
                    ){
                        t+=' T' + this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.champ_table_mere.prefix_numerique_table + ' , ' + this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.champ_table_mere.nom_du_champ + '';
                    }
                    t+='<br /> &nbsp; = &nbsp;<br />';
                    var chacked='';
                    if(this.#obj_webs.nom_zone_cible === 'champs_jointure_gauche'
                           && this.#obj_webs.indice_table_pour_jointure_gauche === i
                           && this.#obj_webs.gauche_0_droite_1 === 1
                           && action_rev !== 'init()'
                    ){
                        chacked=' checked="true" ';
                    }
                    var cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(selectionner_champs_destination1(';
                    cmd+=' indice_table(' + i + ')';
                    cmd+=' nom_zone(type_de_jointure)';
                    cmd+=' gauche_0_droite_1(1)';
                    cmd+=' id(\'champs_selectionnes_1_' + i + '\')';
                    cmd+=' champs_selectionnes(champs_jointure_gauche)';
                    cmd+=' prefix_numerique_table(' + prefix_numerique_table + ')';
                    cmd+=')))';
                    t+='<input type="radio" name="champs_selectionnes" ';
                    t+=' rev_clic1="' + cmd + '" ';
                    t+=' id="champs_selectionnes_1_' + i + '" ';
                    t+=' value="champs_sortie"  ' + chacked + '/>';
                    if(this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche
                           && this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.hasOwnProperty( 'champ_table_fille' )
                           && this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.champ_table_fille !== null
                    ){
                        t+='( T' + this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.champ_table_fille.prefix_numerique_table + ' , ' + this.#obj_webs.ordre_des_tables[i].champs_jointure_gauche.champ_table_fille.nom_du_champ + ')';
                    }
                    t+='</td>';
                }
                t+='</td>';
                t+='</tr>';
            }
            t+='</table>';
        }
        /*
          *
        */
        t+='<div>';
        /*  */
        t+='<b>champs sortie</b> : ';
        var chacked='';
        /* debugger // selectionner_champ_pere action_rev */
        if(this.#obj_webs.type_de_requete === 'insert' || action_rev && action_rev.indexOf( 'selectionner_champ_pere()' ) >= 0){
            chacked=' checked="true" ';
        }
        if(this.#obj_webs.nom_zone_cible === 'champs_sortie'){
            chacked=' checked="true" ';
        }
        /* champs_selectionnes , indice_table , gauche_0_droite_1 */
        var cmd='';
        cmd+='m1(n1(' + this.moi + ')f1(selectionner_champs_destination2(champs_selectionnes(champs_sortie))))';
        t+='<input type="radio" rev_clic1="' + cmd + '"  name="champs_selectionnes" id="champs_selectionnes_1" value="champs_sortie" ' + chacked + '/>';
        if(this.#obj_webs.champs_sortie.length === 0){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(ajouter_une_formule(';
            cmd+='  destination(champs_sortie),';
            cmd+=')))';
            t+='<div class="yy_b1 yy__3" rev_clic1="' + cmd + '">+f()</div>';
        }else{
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(';
            cmd+=' destination(champs_sortie)';
            cmd+=')))';
            t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
        }
        t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(champs_sortie))))">' + this.__ig1.les_svg.poubelle + '</button>';
        /*  */
        t+='</div>';
        /*
        */
        t+='<div id="champs_en_sortie" style="max-width:90%;height:6em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;overflow-wrap:anywhere;border:1px var(--c_coul_fond5) solid;">';
        var contenu='';
        for( let i=0 ; i < this.#obj_webs.champs_sortie.length ; i++ ){
            t+='<div class="yy_b1" style="max-width:90%;overflow-wrap:anywhere;max-height:fit-content;text-wrap:auto;" ';
            if(this.#obj_webs.type_de_requete !== 'select' || this.#obj_webs.type_de_requete !== 'liste_ecran'){
                /* cas insert update */
                /* debugger; */
                let libelle='';
                if(this.#obj_webs.champs_sortie[i].type_d_element === 'champ'){
                    if(this.#obj_webs.type_de_requete === 'insert'){
                        libelle=' affecte(champ(`' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`),:' + this.#obj_webs.champs_sortie[i].nom_du_champ + ')';
                    }else{
                        libelle=' champ(`T' + this.#obj_webs.champs_sortie[i].indice_table + '` , `' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`)';
                    }
                }else if(this.#obj_webs.champs_sortie[i].type_d_element === 'constante'){
                    libelle=this.__ig1.__rev1.ma_constante( this.#obj_webs.champs_sortie[i].constante );
                }else if(this.#obj_webs.champs_sortie[i].type_d_element === 'formule'){
                    libelle=this.#obj_webs.champs_sortie[i].formule.replace( /affecte\(/g , ' affecte(' );
                }
                t+='>' + libelle;
            }else{
                if(this.#obj_webs.champs_sortie[i].type_d_element === 'champ'){
                    if(this.#obj_webs.type_de_requete === 'update'){
                        t+='> affecte(champ(`' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`,:n_' + this.#obj_webs.champs_sortie[i].nom_du_champ + ')';
                    }else if(this.#obj_webs.type_de_requete === 'update'){
                        t+='>affecte(champ(`' + this.#obj_webs.champs_sortie[i].nom_du_champ + '`,:' + this.#obj_webs.champs_sortie[i].nom_du_champ + ')';
                    }else{
                        t+='>T' + this.#obj_webs.champs_sortie[i].indice_table + '.' + this.#obj_webs.champs_sortie[i].nom_du_champ;
                    }
                }else if(this.#obj_webs.champs_sortie[i].type_d_element === 'formule'){
                    t+='>' + this.#obj_webs.champs_sortie[i].formule.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' ).replace( /affecte\(/g , ' affecte(' );
                }
            }
            t+='</div>';
        }
        t+='</div>';
        if(this.#obj_webs.type_de_requete === 'insert'){
            /*  */
            t+='<b>champs_combinaison_insert ( INSERT )</b>';
            t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(champs_combinaison_insert))))">' + this.__ig1.les_svg.poubelle + '</button>';
            let tt='';
            if(this.#obj_webs.champs_combinaison_insert && this.#obj_webs.champs_combinaison_insert.length >= 1){
                for( let j=0 ; j < this.#obj_webs.champs_combinaison_insert.length ; j++ ){
                    let elem=this.#obj_webs.champs_combinaison_insert[j];
                    if(elem.hasOwnProperty( 'formule' )){
                        tt+=elem.formule.replace( /</g , '&lt;' );
                    }else{
                        tt+='(';
                        if(elem.hasOwnProperty( 'commentaire_champ_combinaison' )){
                            tt+=' #(' + elem.commentaire_champ_combinaison.replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + ')';
                        }else{
                            tt+=' #()';
                        }
                        for( let k=0 ; k < elem.champs.length ; k++ ){
                            tt+=' utiliser(' + elem.champs[k].replace( /</g , '&lt;' ) + ')';
                        }
                        tt+=')';
                    }
                }
                if(tt === ''){
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_combinaison_insert))))">+f()</button>';
                }else{
                    var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(champs_combinaison_insert))))';
                    t+='<button  class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                }
                t+='<div id="vv_champs_combinaison_insert" style="max-width:90%;height:5em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;overflow-wrap:anywhere;border:1px var(--c_coul_fond5) solid;">';
                t+=tt.replace( /utiliser\(/g , ' utiliser(' );
                t+='</div>';
            }else{
                t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_combinaison_insert))))">+f()</button>';
            }
            t+='<br />';
            t+='<b>specifites_champs_insert ( INSERT )</b>';
            t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(specifites_champs_insert))))">' + this.__ig1.les_svg.poubelle + '</button>';
            let tt2='';
            let comptage_specificites=0;
            for(let j in this.#obj_webs.specifites_champs_insert){
                comptage_specificites++;
                let elem=this.#obj_webs.specifites_champs_insert[j];
                tt2+=j + '(' + elem + ')';
            }
            if(comptage_specificites > 0){
                if(tt2 === ''){
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(specifites_champs_insert))))">+f()</button>';
                }else{
                    var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(specifites_champs_insert))))';
                    t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                }
                t+='<div id="vv_specifites_champs_insert" style="max-width:90%;height:5em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;overflow-wrap:anywhere;border:1px var(--c_coul_fond5) solid;">';
                t+='specifites_champs_insert(' + tt2 + ')';
                t+='</div>';
            }else{
                t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(specifites_champs_insert))))">+f()</button>';
            }
        }else{
            this.#obj_webs.champs_combinaison_insert=[];
            this.#obj_webs.specifites_champs_insert=[];
        }
        if(this.#obj_webs.type_de_requete === 'update'){
            t+='<b>champs visualisation ( UPDATE )</b>';
            t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(champs_visualisation_update))))">' + this.__ig1.les_svg.poubelle + '</button>';
            if(this.#obj_webs.champs_visualisation_update){
                let tt='';
                for( let i=0 ; i < this.#obj_webs.champs_visualisation_update.length ; i++ ){
                    if(this.#obj_webs.champs_visualisation_update[i].type_d_element === 'formule'){
                        let ob2=this.__ig1.__rev1.t2m( this.#obj_webs.champs_visualisation_update[i].formule );
                        if(ob2.__xst !== __xsu){
                            return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                        }
                        let matcv2=ob2.__xva;
                        let l02=matcv2.length;
                        for( let i=1 ; i < l02 ; i=matcv2[i][12] ){
                            if(matcv2[i][1] === 'champ'
                                   && matcv2[i][2] === 'f'
                                   && matcv2[i][8] === 2
                                   && matcv2[i + 1][2] === 'c'
                                   && matcv2[i + 2][2] === 'c'
                            ){
                                debugger;
                                tt+='champ(`' + matcv2[i + 1][1] + '` , `' + matcv2[i + 2][1] + '`)';
                            }
                        }
                    }else{
                        tt+='champ(`' + this.#obj_webs.champs_visualisation_update[i][0] + '` , `' + this.#obj_webs.champs_visualisation_update[i][1] + '`)';
                    }
                }
                if(tt === ''){
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_visualisation_update))))">+f()</button>';
                }else{
                    var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(champs_visualisation_update))))';
                    t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                }
                /* t+='<div id="vv_les_champs_visualisation_update">' + tt + '</div>'; */
                t+='<div id="vv_les_champs_visualisation_update" style="max-width:90%;height:6em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;overflow-wrap:anywhere;border:1px var(--c_coul_fond5) solid;">';
                t+=tt.replace( /champ\(/g , ' champ(' );
                t+='</div>';
            }
            /*  */
            t+='<b>champs_combinaison_update ( UPDATE )</b>';
            t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(champs_combinaison_update))))">' + this.__ig1.les_svg.poubelle + '</button>';
            let tt='';
            if(this.#obj_webs.champs_combinaison_update && this.#obj_webs.champs_combinaison_update.length >= 1){
                for( let j=0 ; j < this.#obj_webs.champs_combinaison_update.length ; j++ ){
                    let elem=this.#obj_webs.champs_combinaison_update[j];
                    if(elem.hasOwnProperty( 'formule' )){
                        tt+=elem.formule.replace( /</g , '&lt;' );
                    }else{
                        tt+='(';
                        if(elem.hasOwnProperty( 'commentaire_champ_combinaison' )){
                            tt+=' #(' + elem.commentaire_champ_combinaison.replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + ')';
                        }else{
                            tt+=' #()';
                        }
                        for( let k=0 ; k < elem.champs.length ; k++ ){
                            tt+=' utiliser(' + elem.champs[k].replace( /</g , '&lt;' ) + ')';
                        }
                        tt+=')';
                    }
                }
                if(tt === ''){
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_combinaison_update))))">+f()</button>';
                }else{
                    var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(champs_combinaison_update))))';
                    t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                }
                t+='<div id="vv_champs_combinaison_update" style="max-width:90%;height:5em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;overflow-wrap:anywhere;border:1px var(--c_coul_fond5) solid;">';
                t+=tt.replace( /utiliser\(/g , ' utiliser(' );
                t+='</div>';
            }else{
                t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_combinaison_update))))">+f()</button>';
            }
            t+='<br />';
            t+='<b>specifites_champs_update ( UPDATE )</b>';
            t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(specifites_champs_update))))">' + this.__ig1.les_svg.poubelle + '</button>';
            let tt2='';
            let comptage_specificites=0;
            for(let j in this.#obj_webs.specifites_champs_update){
                comptage_specificites++;
                let elem=this.#obj_webs.specifites_champs_update[j];
                tt2+=j + '(' + elem + ')';
            }
            if(comptage_specificites > 0){
                if(tt2 === ''){
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(specifites_champs_update))))">+f()</button>';
                }else{
                    var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(specifites_champs_update))))';
                    t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                }
                t+='<div id="vv_specifites_champs_update" style="max-width:90%;height:5em;overflow-y:scroll;max-height:50em;display:flex;flex-flow:wrap;resize:vertical;overflow-wrap:anywhere;border:1px var(--c_coul_fond5) solid;">';
                t+='specifites_champs_update(' + tt2 + ')';
                t+='</div>';
            }else{
                t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(specifites_champs_update))))">+f()</button>';
            }
        }else{
            this.#obj_webs.champs_visualisation_update=[];
            this.#obj_webs.champs_combinaison_update=[];
            this.#obj_webs.specifites_champs_update=[];
        }
        if(this.#obj_webs.type_de_requete === 'liste_ecran'){
            t+='<b>champs_combinaison_liste ( LISTE ECRAN )</b>';
            t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(champs_combinaison_liste))))">' + this.__ig1.les_svg.poubelle + '</button>';
            if(this.#obj_webs.type_de_requete === 'liste_ecran'){
                let tt='';
                if(this.#obj_webs.champs_combinaison_liste && this.#obj_webs.champs_combinaison_liste.length >= 1){
                    for( let j=0 ; j < this.#obj_webs.champs_combinaison_liste.length ; j++ ){
                        let elem=this.#obj_webs.champs_combinaison_liste[j];
                        if(elem.hasOwnProperty( 'formule' )){
                            tt+=elem.formule.replace( /</g , '&lt;' );
                        }else{
                            tt+='(';
                            if(elem.hasOwnProperty( 'commentaire_champ_combinaison' )){
                                tt+=' #(' + elem.commentaire_champ_combinaison.replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + ')';
                            }else{
                                tt+=' #()';
                            }
                            tt+=' entete_liste(\'' + elem.entete_liste.replace( /\\\'/g , '\'' ).replace( /\\/g , '\\' ).replace( /&lt;/g , '<' ) + '\')';
                            tt+=' format_colonne(\'' + elem.format_colonne.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ).replace( /</g , '&lt;' ) + '\')';
                            tt+=' format_entete(\'' + elem.format_entete.replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ).replace( /</g , '&lt;' ) + '\')';
                            for( let k=0 ; k < elem.champs.length ; k++ ){
                                tt+=' utiliser(' + elem.champs[k].replace( /</g , '&lt;' ) + ')';
                            }
                            tt+=')';
                        }
                    }
                    if(tt === ''){
                        t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_combinaison_liste))))">+f()</button>';
                    }else{
                        var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(champs_combinaison_liste))))';
                        t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                    }
                    t+='<div id="vv_champs_combinaison_liste">' + tt + '</div>';
                }else{
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(champs_combinaison_liste))))">+f()</button>';
                }
            }else{
                this.#obj_webs.champs_combinaison_liste=[];
            }
        }
        /*
          les champs conditions
        */
        t+='<div>';
        t+='champs conditions ( WHERE )';
        if(this.#obj_webs.type_de_requete !== 'insert'){
            if(this.#obj_webs.conditions){
                var i=0;
                if(this.#obj_webs.conditions.length === 0){
                    t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(conditions))))">+f()</button>';
                }else{
                    var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(conditions))))';
                    t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
                }
            }else{
                t+='<button class="yy_b1 yy__3" rev_clic1="m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(conditions))))">+f()</button>';
            }
        }
        t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(conditions))))">' + this.__ig1.les_svg.poubelle + '</button>';
        if(this.#obj_webs.type_de_requete !== 'insert'){
            /* t+='<div>'; */
            if(this.#obj_webs.conditions){
                if(this.#obj_webs.conditions.length > 0){
                    t+='<div>';
                    for( let i=0 ; i < this.#obj_webs.conditions.length ; i++ ){
                        var cmd='m1(n1(' + this.moi + '),f1(retirer_ce_champ_de_where(destination(conditions))))';
                        t+='<button class="yy_b1" id="retirer_ce_champ_de_where"';
                        t+=' style="max-width:90%;overflow-wrap:anywhere;max-height:fit-content;text-wrap:auto;"';
                        t+=' rev_clic1="' + cmd + '">' + this.#obj_webs.conditions[i].formule.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' ) + '</button>';
                    }
                    t+='</div>';
                }
            }
        }
        t+='</div>';
        /*
          les champs compléments
        */
        t+='<div>';
        t+='les complements';
        if(this.#obj_webs.complements){
            if(this.#obj_webs.complements.length > 0){
                var cmd='m1(n1(' + this.moi + '),f1(modifier_la_formule_de_destination(destination(complements))))';
                t+='<button class="yy_svg1 yy__3" rev_clic1="' + cmd + '">' + this.__ig1.les_svg.editer + '</button>';
            }else{
                var cmd='m1(n1(' + this.moi + '),f1(ajouter_une_formule(destination(complements))))';
                t+='<button class="yy_b1 yy__3" rev_clic1="' + cmd + '">+f()</button>';
            }
        }
        t+='<button class="yy_svg1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_destination1(destination(complements))))">' + this.__ig1.les_svg.poubelle + '</button>';
        if(this.#obj_webs.complements){
            if(this.#obj_webs.complements.length > 0){
                for( let i=0 ; i < this.#obj_webs.complements.length ; i++ ){
                    cmd='';
                    cmd+='m1(n1(' + this.moi + '),f1(retirer_ce_champ_de_complements(';
                    cmd+=' destination(complements),';
                    cmd+=')))';
                    t+='<button class="yy_b1" style="max-height:fit-content;" rev_clic1="' + cmd + '"';
                    t+='>' + this.#obj_webs.complements[i].formule.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ).replace( /"/g , '&quot;' ) + '</button>';
                }
            }
        }
        t+='</div>';
        var rev_texte='';
        var valeurs='';
        var provenance='';
        var conditions='';
        var complements='';
        var numero_champ=0;
        var champs_visualisation_update='';
        var champs_combinaison_liste='';
        var champs_combinaison_update='';
        var specifites_champs_update='';
        var specifites_champs_insert='';
        var champs_combinaison_insert='';
        if(this.#obj_webs['champs_sortie'].length > 0){
            var i=0;
            for( i=0 ; i < this.#obj_webs['champs_sortie'].length ; i++ ){
                var elem=this.#obj_webs['champs_sortie'][i];
                if(valeurs !== ''){
                    valeurs+=' ,';
                }
                if(elem.type_d_element === 'champ'){
                    if(this.#obj_webs.type_de_requete === 'update'){
                        valeurs+=CRLF + '      ' + 'affecte( champ( `' + elem.nom_du_champ + '`) , :n_' + elem.nom_du_champ + ')';
                        numero_champ++;
                    }else if(this.#obj_webs.type_de_requete === 'insert'){
                        valeurs+=CRLF + '      ' + 'affecte( champ( `' + elem.nom_du_champ + '`) , :' + elem.nom_du_champ + ')';
                        numero_champ++;
                    }else{
                        valeurs+=CRLF + '      ' + 'champ(`T' + elem.indice_table + '` , `' + elem.nom_du_champ + '` ' + (elem.alias_du_champ && elem.alias_du_champ !== '' ? ( ' , alias_champ(`' + elem.alias_du_champ + '`)' ) : ( '' )) + ' )';
                    }
                }else if(elem.type_d_element === 'constante'){
                    valeurs+=CRLF + '      ' + this.__ig1.__rev1.ma_constante( elem.constante );
                }else if(elem.type_d_element === 'formule'){
                    valeurs+=CRLF + '      ' + elem.formule;
                }
            }
        }
        if(this.#obj_webs['champs_visualisation_update'].length > 0){
            for( i=0 ; i < this.#obj_webs['champs_visualisation_update'].length ; i++ ){
                if(this.#obj_webs.champs_visualisation_update[i].type_d_element === 'formule'){
                    let ob2=this.__ig1.__rev1.t2m( this.#obj_webs.champs_visualisation_update[i].formule );
                    if(ob2.__xst !== __xsu){
                        return({"__xst" : __xer ,"__xme" : this.__ig1.nl2()});
                    }
                    let matcv2=ob2.__xva;
                    let l02=matcv2.length;
                    for( let i=1 ; i < l02 ; i=matcv2[i][12] ){
                        if(matcv2[i][1] === 'champ'
                               && matcv2[i][2] === 'f'
                               && matcv2[i][8] === 2
                               && matcv2[i + 1][2] === 'c'
                               && matcv2[i + 2][2] === 'c'
                        ){
                            debugger;
                            champs_visualisation_update+='champ(`' + matcv2[i + 1][1] + '` , `' + matcv2[i + 2][1] + '` )';
                        }
                    }
                }else{
                    champs_visualisation_update+='champ(`' + this.#obj_webs['champs_visualisation_update'][i][0] + '`,`' + this.#obj_webs['champs_visualisation_update'][i][1] + '` )';
                }
            }
        }
        if(this.#obj_webs['champs_combinaison_liste'].length > 0){
            for( i=0 ; i < this.#obj_webs['champs_combinaison_liste'].length ; i++ ){
                if(this.#obj_webs['champs_combinaison_liste'][i].hasOwnProperty( 'formule' )){
                    /* lors de l'ajout de la formule on a un champ "formule" */
                    champs_combinaison_liste+=this.#obj_webs['champs_combinaison_liste'][i].formule;
                }else{
                    champs_combinaison_liste+='(\n';
                    champs_combinaison_liste+='   #(' + this.#obj_webs['champs_combinaison_liste'][i].commentaire_champ_combinaison.replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + ')\n';
                    champs_combinaison_liste+='   entete_liste(\'' + this.#obj_webs['champs_combinaison_liste'][i].entete_liste + '\')\n';
                    champs_combinaison_liste+='   format_colonne(\'' + this.#obj_webs['champs_combinaison_liste'][i].format_colonne + '\')\n';
                    champs_combinaison_liste+='   format_entete(\'' + this.#obj_webs['champs_combinaison_liste'][i].format_entete + '\')\n';
                    for( let j=0 ; j < this.#obj_webs['champs_combinaison_liste'][i].champs.length ; j++ ){
                        champs_combinaison_liste+='   utiliser(' + this.#obj_webs['champs_combinaison_liste'][i].champs[j] + ')\n';
                    }
                    champs_combinaison_liste+=')\n';
                }
            }
        }
        if(this.#obj_webs['champs_combinaison_update'].length > 0){
            for( i=0 ; i < this.#obj_webs['champs_combinaison_update'].length ; i++ ){
                if(this.#obj_webs['champs_combinaison_update'][i].hasOwnProperty( 'formule' )){
                    /* lors de l'ajout de la formule on a un champ "formule" */
                    champs_combinaison_update+=this.#obj_webs['champs_combinaison_update'][i].formule;
                }else{
                    champs_combinaison_update+='(\n';
                    champs_combinaison_update+='   #(' + this.#obj_webs['champs_combinaison_update'][i].commentaire_champ_combinaison.replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + ')\n';
                    for( let j=0 ; j < this.#obj_webs['champs_combinaison_update'][i].champs.length ; j++ ){
                        champs_combinaison_update+='   utiliser(' + this.#obj_webs['champs_combinaison_update'][i].champs[j] + ')\n';
                    }
                    champs_combinaison_update+=')\n';
                }
            }
        }
        for(i in this.#obj_webs['specifites_champs_update']){
            specifites_champs_update+=i + '(' + this.#obj_webs['specifites_champs_update'][i] + ')';
        }
        for(i in this.#obj_webs['specifites_champs_insert']){
            specifites_champs_insert+=i + '(' + this.#obj_webs['specifites_champs_insert'][i] + ')';
        }
        if(this.#obj_webs['champs_combinaison_insert'].length > 0){
            for( i=0 ; i < this.#obj_webs['champs_combinaison_insert'].length ; i++ ){
                if(this.#obj_webs['champs_combinaison_insert'][i].hasOwnProperty( 'formule' )){
                    /* lors de l'ajout de la formule on a un champ "formule" */
                    champs_combinaison_insert+=this.#obj_webs['champs_combinaison_insert'][i].formule;
                }else{
                    champs_combinaison_insert+='(\n';
                    champs_combinaison_insert+='   #(' + this.#obj_webs['champs_combinaison_insert'][i].commentaire_champ_combinaison.replace( /\\'/g , '\'' ).replace( /\\\\/g , '\\' ) + ')\n';
                    for( let j=0 ; j < this.#obj_webs['champs_combinaison_insert'][i].champs.length ; j++ ){
                        champs_combinaison_insert+='   utiliser(' + this.#obj_webs['champs_combinaison_insert'][i].champs[j] + ')\n';
                    }
                    champs_combinaison_insert+=')\n';
                }
            }
        }
        if(this.#obj_webs['ordre_des_tables'].length > 0){
            var i=0;
            for( i=0 ; i < this.#obj_webs['ordre_des_tables'].length ; i++ ){
                var elem=this.#obj_webs['ordre_des_tables'][i];
                if(provenance !== ''){
                    provenance+=',';
                }
                provenance+=CRLF + '      ' + elem.jointure + '(';
                provenance+=CRLF + '         ' + 'source(';
                provenance+='nom_de_la_table(';
                if(this.#obj_webs.type_de_requete === 'insert' || this.#obj_webs.type_de_requete === 'delete'){
                    provenance+=elem.nom_de_la_table + ',base(b' + elem.id_bdd + ')';
                }else{
                    /* this.#obj_webs.type_de_requete === 'update' */
                    provenance+=elem.nom_de_la_table + ',alias(' + elem.alias_de_la_table + '),base(b' + elem.id_bdd + ')';
                }
                provenance+=')';
                provenance+=')';
                if(elem.jointure === 'jointure_gauche'){
                    provenance+=',';
                    provenance+=CRLF + '         contrainte(';
                    provenance+=CRLF + '            egal(';
                    provenance+='  champ(';
                    /* debugger */
                    if(elem.champs_jointure_gauche.hasOwnProperty( 'champ_table_mere' )
                           && elem.champs_jointure_gauche.champ_table_mere !== null
                    ){
                        provenance+='   T' + elem.champs_jointure_gauche.champ_table_mere.prefix_numerique_table + ' , ' + elem.champs_jointure_gauche.champ_table_mere.nom_du_champ;
                    }
                    provenance+='  ),';
                    provenance+='  champ(';
                    if(elem.champs_jointure_gauche.hasOwnProperty( 'champ_table_fille' )
                           && elem.champs_jointure_gauche.champ_table_fille !== null
                    ){
                        provenance+='   T' + elem.champs_jointure_gauche.champ_table_fille.prefix_numerique_table + ' , ' + elem.champs_jointure_gauche.champ_table_fille.nom_du_champ;
                    }
                    provenance+='  )';
                    provenance+=' )';
                    provenance+=CRLF + '         )';
                }
                provenance+=CRLF + ')';
            }
        }
        if(this.#obj_webs['conditions'] && this.#obj_webs['conditions'].length > 0){
            var i=0;
            for( i=0 ; i < this.#obj_webs['conditions'].length ; i++ ){
                var elem=this.#obj_webs['conditions'][i];
                if(conditions !== ''){
                    conditions+=',';
                }
                if(elem.type_d_element === 'champ'){
                    conditions+=CRLF + '      ' + 'champ(T' + elem.indice_table + '.' + elem.nom_du_champ + ')';
                }else if(elem.type_d_element === 'formule'){
                    conditions+=CRLF + '      ' + elem.formule;
                }
            }
            conditions='conditions(' + conditions + ')';
        }
        if(this.#obj_webs['complements'] && this.#obj_webs['complements'].length > 0){
            var i=0;
            for( i=0 ; i < this.#obj_webs['complements'].length ; i++ ){
                var elem=this.#obj_webs['complements'][i];
                if(complements !== ''){
                    complements+=',';
                }
                if(elem.type_d_element === 'champ'){
                    complements+=CRLF + '   ' + 'champ(T' + elem.indice_table + '.' + elem.nom_du_champ + ')';
                }else if(elem.type_d_element === 'formule'){
                    complements+=CRLF + '   ' + elem.formule;
                }
            }
        }
        if(this.#obj_webs.type_de_requete === 'requete_manuelle'){
            rev_texte+='manuelle(';
        }else if(this.#obj_webs.type_de_requete === 'select' || this.#obj_webs.type_de_requete === 'liste_ecran'){
            rev_texte+='sélectionner(';
        }else if(this.#obj_webs.type_de_requete === 'insert'){
            rev_texte+='insérer(';
        }else if(this.#obj_webs.type_de_requete === 'update'){
            rev_texte+='modifier(';
        }else if(this.#obj_webs.type_de_requete === 'delete'){
            rev_texte+='supprimer(';
        }
        var i={};
        for(i in this.#obj_webs['bases']){
            var liste_des_bases='';
            if(this.#obj_webs['bases'][i].selectionne === true){
                if(liste_des_bases !== ''){
                    liste_des_bases+=',';
                }
                liste_des_bases+=i;
            }
        }
        rev_texte+=CRLF + '   ' + 'valeurs(' + valeurs + CRLF + '   )';
        if(champs_visualisation_update !== ''){
            rev_texte+=CRLF + '   ' + 'champs_visualisation_update(' + champs_visualisation_update + ')';
        }
        if(champs_combinaison_liste !== ''){
            rev_texte+=CRLF + '   ' + 'champs_combinaison_liste(' + champs_combinaison_liste + ')';
        }
        if(champs_combinaison_update !== ''){
            rev_texte+=CRLF + '   ' + 'champs_combinaison_update(' + champs_combinaison_update + ')';
        }
        if(specifites_champs_update !== ''){
            rev_texte+=CRLF + '   specifites_champs_update(' + specifites_champs_update + ')';
        }
        if(specifites_champs_insert !== ''){
            rev_texte+=CRLF + '   specifites_champs_insert(' + specifites_champs_insert + ')';
        }
        if(champs_combinaison_insert !== ''){
            rev_texte+=CRLF + '   ' + 'champs_combinaison_insert(' + champs_combinaison_insert + ')';
        }
        if(provenance !== ''){
            rev_texte+=CRLF + '   ' + 'provenance(' + provenance;
            rev_texte+=CRLF + '   )';
        }
        if(conditions !== ''){
            rev_texte+=CRLF + '   ' + conditions;
        }
        if(complements !== ''){
            rev_texte+=CRLF + '   ,complements(' + complements + ')';
        }
        rev_texte+=CRLF + ')';
        /*
          var tableau1=this.__ig1.__rev1.txt_en_tableau(rev_texte);
          var matriceFonction=functionToArray2(tableau1.__xva,true,false,'');
        */
        let nom_des_bases=[];
        var matriceFonction=this.__ig1.__rev1.rev_tm( rev_texte );
        if(matriceFonction.__xst === __xsu){
            var obj2=this.__ig1.__rev1.matrice_vers_source_rev1( matriceFonction.__xva , 0 , true , 1 );
            if(obj2.__xst === __xsu){
                rev_texte=obj2.__xva;
                let matrice_requete=matriceFonction.__xva;
                /*
                  les requetes select peuvent être multibase 
                  ( select * from b1.tbl_dans_b1 T0 , b2.tbl_dans_b1 T1 WHERE  T0.id = T1.id )
                  il faut le détecter
                */
                let lmr01=matrice_requete.length;
                for( let i=1 ; i < lmr01 ; i=matrice_requete[i][12] ){
                    if(matrice_requete[i][1] === 'sélectionner' && matrice_requete[i][2] === 'f'){
                        for( let j=i + 1 ; j < lmr01 ; j=matrice_requete[j][12] ){
                            if(matrice_requete[j][1] === 'provenance' && matrice_requete[j][2] === 'f'){
                                for( let k=j + 1 ; k < lmr01 ; k=matrice_requete[k][12] ){
                                    if((matrice_requete[k][1] === 'table_reference'
                                               || matrice_requete[k][1] === 'jointure_gauche'
                                               || matrice_requete[k][1] === 'jointure_croisée')
                                           && matrice_requete[k][2] === 'f'
                                    ){
                                        for( let l=k + 1 ; l < lmr01 ; l=matrice_requete[l][12] ){
                                            if(matrice_requete[l][1] === 'source' && matrice_requete[l][2] === 'f'){
                                                for( let m=l + 1 ; m < lmr01 ; m=matrice_requete[m][12] ){
                                                    if(matrice_requete[m][1] === 'nom_de_la_table' && matrice_requete[m][2] === 'f'){
                                                        for( let n=m + 1 ; n < lmr01 ; n=matrice_requete[n][12] ){
                                                            if(matrice_requete[n][1] === 'base'
                                                                   && matrice_requete[n][2] === 'f'
                                                                   && matrice_requete[n][8] === 1
                                                                   && matrice_requete[n + 1][2] === 'c'
                                                            ){
                                                                let trouvé=false;
                                                                for(let zz in nom_des_bases){
                                                                    if(matrice_requete[n + 1][1] === nom_des_bases[zz]){
                                                                        trouvé=true;
                                                                        break;
                                                                    }
                                                                }
                                                                if(trouvé === false){
                                                                    nom_des_bases.push( matrice_requete[n + 1][1] );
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
        if(this.#obj_webs.type_de_requete === 'requete_manuelle'){
            if(rev_initial === null){
                if(this.#globale_rev_requete === ''){
                    rev_texte='requete_manuelle(' + CRLF;
                    var i={};
                    for(i in this.#obj_webs['bases']){
                        var liste_des_bases='';
                        if(this.#obj_webs['bases'][i].selectionne === true){
                            if(liste_des_bases !== ''){
                                liste_des_bases+=',';
                            }
                            liste_des_bases+=i;
                        }
                    }
                    rev_texte+=')' + CRLF;
                }else{
                    if(this.#globale_rev_requete !== ''){
                        rev_texte=this.#globale_rev_requete;
                    }
                }
            }else{
                if(rev_initial.value === ''){
                    rev_texte='requete_manuelle(' + CRLF;
                    var i={};
                    for(i in this.#obj_webs['bases']){
                        var liste_des_bases='';
                        if(this.#obj_webs['bases'][i].selectionne === true){
                            if(liste_des_bases !== ''){
                                liste_des_bases+=',';
                            }
                            liste_des_bases+=i;
                        }
                    }
                    rev_texte+=')' + CRLF;
                }
            }
            if(rev_initial !== null){
                rev_texte=rev_initial.value;
            }
        }
        let liste_des_meta='';
        if(this.#obj_webs.type_de_requete === 'delete' && this.#obj_webs.ne_pas_tester_les_dependances_de_suppression === 1){
            liste_des_meta+='ne_pas_tester_les_dependances_de_suppression(1)';
        }
        if(this.#obj_webs.type_de_requete === 'delete' && this.#obj_webs.ne_pas_exclure_les_id_a_ne_pas_supprimer === 1){
            liste_des_meta+='ne_pas_exclure_les_id_a_ne_pas_supprimer(1)';
        }
        if((this.#obj_webs.type_de_requete === 'update'
                   || this.#obj_webs.type_de_requete === 'insert')
               && this.#obj_webs.ne_pas_traiter_la_maj_ts_modification === 1
        ){
            liste_des_meta+='ne_pas_traiter_la_maj_ts_modification(1)';
        }
        if((this.#obj_webs.type_de_requete === 'update'
                   || this.#obj_webs.type_de_requete === 'insert')
               && this.#obj_webs.ne_pas_traiter_la_maj_ts_creation === 1
        ){
            liste_des_meta+='ne_pas_traiter_la_maj_ts_creation(1)';
        }
        if(this.#obj_webs.type_de_requete === 'insert' && this.#obj_webs.insert_brut === 1){
            liste_des_meta+='insert_brut(1)';
        }
        if((this.#obj_webs.type_de_requete === 'insert'
                       || this.#obj_webs.type_de_requete === 'select'
                       || this.#obj_webs.type_de_requete === 'liste_ecran')
                   && this.#obj_webs.inclure_le_prefixe_de_la_base_devant_la_table === 1
               || nom_des_bases.length > 1
        ){
            liste_des_meta+='inclure_le_prefixe_de_la_base_devant_la_table(1)';
        }
        if(this.#obj_webs.type_de_requete === 'update' && this.#obj_webs.ne_pas_traiter_le_numero_de_revision === 1){
            liste_des_meta+='ne_pas_traiter_le_numero_de_revision(1)';
        }
        if(liste_des_meta !== ''){
            rev_texte='#(meta(' + liste_des_meta + ')),\n' + rev_texte;
        }
        t+='<div class="yy_conteneur_txtara" style="margin-top:15px;">';
        t+='  <div>';
        t+='    <b>rev : </b>';
        t+=this.__ig1.__fnt1.boutons_rev3( 'vv_zone_rev_01' );
        t+='    <button class="yy_b1 yy__0" rev_clic1="m1(n1(' + this.moi + '),f1(raz_champs_tous()))" title="raz des champs sortie , condition et compléments">RAZ</button>';
        t+='  </div>';
        t+='  <textarea disabled ';
        t+='    class="txtar1" ';
        t+='    data-editeur1="rev" id="vv_zone_rev_01" rows="10" autocorrect="off" autocapitalize="off" spellcheck="false">';
        if(this.#obj_webs.type_de_requete === 'requete_manuelle'){
            t+='' + this.#globale_rev_requete.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ) + '';
        }else{
            t+='' + rev_texte.replace( /</g , '&lt;' ).replace( />/g , '&gt;' ) + '';
        }
        t+='  </textarea></div>';
        /*
          =====================================================================================================
        */
        t+='<div> commentaire : ';
        t+='    <input style="width:50%" type="text" id="cht_commentaire_requete" value="' + this.#globale_commentaire_requete.replace( /&/g , '&amp;' ).replace( '<' , '&lt;' ).replace( '>' , '&gt;' ).replace( '"' , '&quot;' ) + '"/>';
        t+='<button class="yy_svg1 yy__0 rev_b_ctxt" rev_clic1="m1(n1(__fnt1),f1(vider_la_zone(zone_source(cht_commentaire_requete))))" title="vider la zone">' + this.__ig1.les_svg.ensemble_vide + '</button>';
        t+='    , souche : <input type="range" id="che_est_souche_requete" class="yy_ouinon" min="0" max="1" step="1" value="' + this.#che_est_souche_requete + '" >';
        t+='    <button class="yy_b1 yy__4" id="bouton_aller_a_generer_le_programme1" style="display:inline-block;" rev_clic1="m1(n1(' + this.moi + '),f1(aller_a_generer_le_programme1()))">générer pgm</button>';
        t+='    <br />';
        t+='    table de référence : ';
        t+='    <input style="width:50%" type="text" id="chp_table_reference_requete" value="' + this.#globale_chp_table_reference_requete.replace( /&/g , '&amp;' ).replace( '<' , '&lt;' ).replace( '>' , '&gt;' ).replace( '"' , '&quot;' ) + '"/>';
        t+='    <input type="hidden" id="che_base_reference_requete" value="' + this.#globale_che_base_reference_requete + '"/>';
        t+='</div>';
        t+='<div class="yy_conteneur_txtara">';
        t+=' <div>';
        t+='    <b>SQL : </b>';
        var cmd='';
        cmd+='m1(n1(' + this.moi + '),f1(transform_textarea_rev_vers_sql(';
        cmd+=' txtarea_source(vv_zone_rev_01),';
        cmd+=' txtarea_dest(txtar2),';
        cmd+=' id_requete(' + this.#globale_id_requete + '),';
        cmd+=' effacer_la_pile_des_messages(1),';
        cmd+=')))';
        t+='    <button class="yy_b1 yy__1" rev_clic1="' + cmd + '" title="convertir rev en SQL">R2S</button>';
        if(this.#globale_id_requete > 0){
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(bouton_modifier_le_rev_en_base(id_requete(' + this.#globale_id_requete + '),retour_a_la_liste(1))))';
            t+='    <button class="yy_b1 yy__3" rev_clic1="' + cmd + '" title="modifier en base et retour">m_b(' + this.#globale_id_requete + ') &amp; retour</button>';
            document.getElementById( 'init' ).value=this.#globale_rev_requete.replace( /</g , '&lt;' ).replace( />/g , '&gt;' );
            var cmd='';
            cmd+='m1(n1(' + this.moi + '),f1(bouton_modifier_le_rev_en_base(id_requete(' + this.#globale_id_requete + '))))';
            t+='    <button class="yy_b1 yy__1" rev_clic1="' + cmd + '"  title="modifier en base">m_b(' + this.#globale_id_requete + ')</button>';
        }
        var cmd='m1(n1(' + this.moi + '),f1(bouton_ajouter_le_rev_en_base(chi_id_requete(' + this.#globale_id_requete + '),chi_id_basedd(' + base_de_reference + '))))';
        t+='    <button class="yy_b1 yy__3" rev_clic1="' + cmd + '" title="ajouter en base">ajouter en base</button>';
        t+=this.__ig1.__fnt1.boutons_edition1( 'txtar2' );
        t+=' </div>';
        t+=' <textarea class="txtar1" id="txtar2" rows="5" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>';
        t+='</div>';
        /*
          =====================================================================================================
        */
        t+='<div style="margin-top:10px;" class="yy_conteneur_txtara">';
        t+='    <div>';
        t+='        <b>js : </b>';
        t+='        ' + this.__ig1.__fnt1.boutons_edition1( 'js1_de_la_requete' );
        t+='    </div>';
        t+='    <textarea class="txtar1" id="js1_de_la_requete" data-editeur1="source_editeur1" rows="20" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>';
        t+='</div>';
        /*
          =====================================================================================================
        */
        this.#div_de_travail.innerHTML=t;
        if(this.#che_est_souche_requete === 1){
            document.getElementById( 'bouton_aller_a_generer_le_programme1' ).style.visibility='visible';
        }else{
            document.getElementById( 'bouton_aller_a_generer_le_programme1' ).style.visibility='hidden';
        }
    }
    /*
      =============================================================================================================
    */
    modifier_la_requete_en_base( mat , d ){
        let retour_a_la_liste=0;
        for( let i=d + 1 ; i < mat.length ; i=mat[i][12] ){
            if(mat[i][1] === "retour_a_la_liste" && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                retour_a_la_liste=parseInt( mat[i + 1][1] , 10 );
            }
        }
        if(retour_a_la_liste === 1){
            this.__ig1.redirection1( 'm1(n1(requetes1),f1(entree_module()))' , null );
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    bouton_modifier_le_rev_en_base( mat , d ){
        let id_requete=0;
        if(document.getElementById( 'js1_de_la_requete' ).value === ''){
            if(!confirm( 'avec zone js vide ?' )){
                return({"__xst" : __xsu});
            }
        }
        let retour_a_la_liste=0;
        for( let i=d + 1 ; i < mat.length ; i++ ){
            if(mat[i][1] === 'id_requete' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                id_requete=parseInt( mat[i + 1][1] , 10 );
            }else if(mat[i][1] === 'retour_a_la_liste' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                retour_a_la_liste=1;
            }
        }
        this.__ig1.supprimer_les_messages();
        var obj1=this.__ig1.__rev1.rev_tm( document.getElementById( 'vv_zone_rev_01' ).value );
        if(obj1.__xst === __xsu){
            var obj2=this.__m_rev_vers_sql1.c_tab_vers_sql( obj1.__xva , {} );
            if(obj2.__xst === __xsu){
                let obj={
                    "__xac" : 'pm1(m1(n1(' + this.moi + '),f1(modifier_la_requete_en_base(retour_a_la_liste(' + retour_a_la_liste + ')))))' ,
                    "__xva" : {
                        "rev" : document.getElementById( 'vv_zone_rev_01' ).value ,
                        "sql" : document.getElementById( 'txtar2' ).value ,
                        "js" : document.getElementById( 'js1_de_la_requete' ).value ,
                        "type" : this.#obj_webs.type_de_requete ,
                        "cht_matrice_requete" : obj1.__xva ,
                        "cht_commentaire_requete" : document.getElementById( 'cht_commentaire_requete' ).value ,
                        "che_est_souche_requete" : parseInt( document.getElementById( 'che_est_souche_requete' ).value , 10 ) ,
                        "chp_table_reference_requete" : document.getElementById( 'chp_table_reference_requete' ).value ,
                        "che_base_reference_requete" : document.getElementById( 'che_base_reference_requete' ).value ,
                        "chi_id_requete" : id_requete ,
                        "retour_a_la_liste" : retour_a_la_liste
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
    compiler_en_ligne( mat , d , le_colis1=null ){
        /*
          this.traite_les_donnees_base_et_requetes_du_serveur( mat , d , le_colis1 );
        */
        let obj=this._rev_de_sql_vers_js1.traite_les_donnees_base_et_requetes_du_serveur( mat , d , le_colis1 );
        if(obj.__xst !== __xsu){
            return obj;
        }
        this.#globale_id_requete=obj.__xva.a_retourner.globale_id_requete;
        this.#globale_rev_requete=obj.__xva.a_retourner.globale_rev_requete;
        this.#globale_type_requete=obj.__xva.a_retourner.globale_type_requete;
        this.#globale_commentaire_requete=obj.__xva.a_retourner.globale_commentaire_requete;
        this.#globale_chp_table_reference_requete=obj.__xva.a_retourner.globale_chp_table_reference_requete;
        this.#globale_che_base_reference_requete=obj.__xva.a_retourner.globale_che_base_reference_requete;
        this.#che_est_souche_requete=obj.__xva.a_retourner.che_est_souche_requete;
        this.#obj_webs=obj.__xva.a_retourner.obj_webs;
        let chi_id_requete=0;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'chi_id_requete' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                chi_id_requete=parseInt( mat[i + 1][1] );
            }
        }
        /*  */
        /* console.log( '=========================compiler_en_ligne=' , this.#obj_webs ); */
        let donnees_recues_a_transmettre={
            "__xva" : {"les_bases_du_projet" : le_colis1.__xva.les_bases_du_projet ,"chi_id_requete" : chi_id_requete ,"requete" : le_colis1.__xva.requete}
        };
        let obj0=this._rev_de_sql_vers_js1.compiler_requete_vers_js1( [] , 0 , donnees_recues_a_transmettre );
        if(obj0.__xst !== __xsu){
            return({"__xst" : __xer ,"__xme" : '[' + this.__ig1.nl2() + ']'});
        }
        let obj1=this.transform_source_rev_vers_sql( le_colis1.__xva.requete['T0_cht_rev_requete'] , chi_id_requete );
        return obj1;
    }
    /*
      =============================================================================================================
    */
    charger_la_requete( mat , d , le_colis1=null ){
        /*
          analyse du rev initial
        */
        let obj=this._rev_de_sql_vers_js1.traite_les_donnees_base_et_requetes_du_serveur( mat , d , le_colis1 );
        this.#globale_id_requete=obj.__xva.a_retourner.globale_id_requete;
        this.#globale_rev_requete=obj.__xva.a_retourner.globale_rev_requete;
        this.#globale_type_requete=obj.__xva.a_retourner.globale_type_requete;
        this.#globale_commentaire_requete=obj.__xva.a_retourner.globale_commentaire_requete;
        this.#globale_chp_table_reference_requete=obj.__xva.a_retourner.globale_chp_table_reference_requete;
        this.#globale_che_base_reference_requete=obj.__xva.a_retourner.globale_che_base_reference_requete;
        this.#che_est_souche_requete=obj.__xva.a_retourner.che_est_souche_requete;
        this.#obj_webs=obj.__xva.a_retourner.obj_webs;
        this.afficher_les_donnees( 'init()' );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    page_requete1( mat , d , le_colis1=null ){
        let chi_id_requete=0;
        let l01=mat.length;
        for( let i=d + 1 ; i < l01 ; i=mat[i][12] ){
            if(mat[i][1] === 'chi_id_requete' && mat[i][2] === 'f' && mat[i][8] === 1 && mat[i + 1][2] === 'c'){
                chi_id_requete=parseInt( mat[i + 1][1] );
            }
        }
        let o1='';
        o1+='<h1>concevoir une requete';
        o1+=' <button class="yy_b1" style="font-weight:normal;" rev_clic1="m1(n1(requetes1),f1(entree_module()))" title="revenir à la liste" >⬱</button>';
        o1+='</h1>';
        o1+='<div id="vv_requetes_creer1"></div>';
        o1+='<div id="div_de_travail" style="max-width:100%;">Veuillez patienter</div>';
        /*  */
        o1+='<div>';
        o1+='    <b>rev initial</b>';
        o1+='</div>';
        o1+='<div class="yy_conteneur_txtara">';
        o1+='    <textarea class="txtar1" id="init" rows="10" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>';
        o1+='</div>';
        o1+='';
        this.__ig1.maj_contenu_principal( o1 );
        this.__ig1.maj_hash( mat , 0 );
        this.__ig1.maj_title_htm1( 'concevoir un sql' );
        let obj={"__xac" : 'pm1(m1(n1(' + this.moi + '),f1(charger_la_requete(chi_id_requete(' + chi_id_requete + ')))))'};
        this.__ig1.envoyer_un_colis_au_worker( obj );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    f1( mat , d , __xva_avant , e1=null ){
        switch (mat[d][1]){
            case 'xxxxx' : break;
            default:
                if(e1 && e1.hasOwnProperty( 'stack' )){
                    this.__ig1.ajoute_message( {"__xst" : __xdv ,"__xme" : e1.stack} );
                }
                this.__ig1.ajoute_message( {"__xst" : __xdv ,"__xme" : 'la fonction "' + mat[d][1] + '" n\'est pas traitée ou contient une erreur'} );
                this.__ig1.affiche_les_messages();
                
        }
        return({"__xst" : __xsu});
    }
    _rev_de_sql_vers_js1=null;
    /*
      =============================================================================================================
    */
    constructor( mat , d , __ig1 ){
        this.__ig1=__ig1;
        this.__m_rev_vers_sql1=new w_rev_vers_sql1( '__m_rev_vers_sql1' , this.__ig1 );
        this._rev_de_sql_vers_js1=new _rev_de_sql_vers_js1( this.__ig1 );
    }
    /*
      =============================================================================================================
    */
}
export{x_ecran_concevoir_une_requete1 as x_ecran_concevoir_une_requete1};