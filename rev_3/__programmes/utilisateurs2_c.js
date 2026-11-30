class utilisateurs2{
    /*
      ref_liste_ecran=1226;
      ref_select=;
      ref_insert=;
      ref_update=;
      ref_delete=;
      pour_sous_liste_uniquement=1;
    */
    moi='utilisateurs2';
    DUN_DUNE_ELEMENT_GERE='d\'un utilisateur';
    LISTE_DES_ELEMENTS_GERES='liste des utilisateurs';
    __ig1=null;
    /*
      filtres liste
    */
    tableau_des_filtres={
        "sous_liste2" : {
            "__num_page" : {"nom" : '__num_page' ,"taille" : 9 ,"défaut" : 0 ,"masqué" : true} ,
            "T0_chi_id_utilisateur" : {"nom" : 'id' ,"taille" : 9 ,"défaut" : '' ,"masqué" : false} ,
            "T0_che_actif_utilisateur" : {"nom" : 'actif' ,"taille" : 9 ,"défaut" : '' ,"masqué" : false ,"genre" : 5} ,
            "T0_chp_nom_de_connexion_utilisateur" : {"nom" : 'nom de connexion' ,"taille" : 9 ,"défaut" : '' ,"masqué" : false} ,
            "T0_chx_acces_utilisateur" : {"nom" : 'accès' ,"taille" : 9 ,"défaut" : '' ,"masqué" : false} ,
            "T1_chp_nom_acces" : {"nom" : 'nom accès' ,"taille" : 9 ,"défaut" : '' ,"masqué" : false} ,
            "T1_che_actif_acces" : {"nom" : 'actif accès' ,"taille" : 9 ,"défaut" : '' ,"masqué" : false ,"genre" : 5}
        }
    };
    /*
    */
    filtres={};
    __variables_module={};
    /*
      =============================================================================================================
    */
    f1( mat , d , le_colis1=null ){
        switch (mat[d][1]){
            case 'xxxxx' :
                /*
                  this.__ig1.fermer_la_sous_fenetre();
                  this.entree_module( null );
                */
                break;
                
            default:
                return({"__xst" : __xer ,"__xme" : 'dans l\'interface client "' + mat[d][1] + '" n\'est pas traitée ou bien comporte une erreur'});
                
        }
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    constructor( mat , d , __ig1 ){
        this.__ig1=__ig1;
        for(let i in this.tableau_des_filtres){
            this.filtres[i]={};
            for(let j in this.tableau_des_filtres[i]){
                this.filtres[i][j]=this.tableau_des_filtres[i][j].défaut;
            }
        }
        let aa=sessionStorage.getItem( this.__ig1.cle_lst0 + '_' + this.moi );
        if(aa !== null){
            let jso=JSON.parse( aa );
            for(let i in this.tableau_des_filtres.sous_liste2){
                this.filtres.sous_liste2[i]=jso[i]??this.tableau_des_filtres.sous_liste2[i].défaut;
            }
        }else{
            sessionStorage.setItem( this.__ig1.cle_lst0 + '_' + this.moi , JSON.stringify( {"filtres" : this.filtres} ) );
        }
    }
    /*
      =============================================================================================================
    */
    entree_module( mat , d ){
        this.__ig1.recupere_liste_initiale( mat , d , this );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
    zones_sous_liste2( mat , d , le_colis1 ){
        let o1='';
        let obj2=this.__ig1.construire_les_zones_filtres2( mat , d , le_colis1 , this , 'grandeurs2' );
        o1+=obj2.html2;
        if(le_colis1 !== null && le_colis1.__xva.hasOwnProperty( 'sous_liste2' )){
            let la_methode='';
            let contient_une_methode=false;
            if(le_colis1.__xva.hasOwnProperty( 'methode_sur_click2' ) && le_colis1.__xva.methode_sur_click2.trim() !== ''){
                let methode_sur_click2=le_colis1.__xva.methode_sur_click2.trim();
                methode_sur_click2='m1(' + methode_sur_click2.substr( methode_sur_click2 , methode_sur_click2.length - 2 );
                la_methode='' + methode_sur_click2;
                contient_une_methode=true;
            }else{
                la_methode='m1(n1(__ig1),f1(choisir_dans_sous_fenetre2(';
            }
            let lst='';
            for(let i in le_colis1.__xva.sous_liste2.__xva){
                let tup=le_colis1.__xva.sous_liste2.__xva[i];
                lst+='<tr>';
                lst+='<td style="text-wrap-mode: nowrap;">';
                let parametres='';
                parametres+=la_methode;
                parametres+=' nom_champ_dans_parent2(' + obj2.nom_champ_dans_parent2 + ')';
                parametres+=' nom_libelle_dans_parent2(' + obj2.nom_libelle_dans_parent2 + ')';
                parametres+=' id2(' + tup.T0_chi_id_utilisateur + ')';
                let libelle2='';
                libelle2+='(' + tup.T0_chi_id_utilisateur + ') ';
                libelle2+=tup.T0_chp_nom_de_connexion_utilisateur ?
                  ( 
                    ' , ' + this.__ig1.fi2( tup.T0_chp_nom_de_connexion_utilisateur )
                  ) : ( 
                    ''
                  );
                parametres+=' libelle2(\'' + this.__ig1.fi1( libelle2 ).replace( /\\/g , '\\\\' ).replace( /\'/g , '\\\'' ) + '\')';
                parametres+=')))';
                lst+='  <button class="yy_b1 yy__2" rev_clic1="' + parametres + '">=&gt;</button>';
                lst+='</td>';
                /*
                */
                lst+='<td style="text-align:center;">';
                /* cas liste2 4.2 */
                lst+=this.__ig1.fi2( tup.T0_chi_id_utilisateur );
                lst+='</td>';
                /*
                */
                /* combinaison */
                /* cas liste2 3.0 */
                lst+='<td style="text-align:center;">';
                if(tup.T0_che_actif_utilisateur === 0){
                    lst+='<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">' + this.__ig1.les_svg.rond_rouge1 + '</div>';
                }else{
                    lst+='<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">' + this.__ig1.les_svg.rond_vert1 + '</div>';
                }
                /* cas liste2 3.2 */
                lst+=' <span class="" style="">' + this.__ig1.fi2( tup.T0_chp_nom_de_connexion_utilisateur ) + '</span>';
                lst+='</td>';
                /*
                */
                /* combinaison */
                /* cas liste2 3.0 */
                lst+='<td style="text-align:center;">';
                if(tup.T1_che_actif_acces === 0){
                    lst+='<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">' + this.__ig1.les_svg.rond_rouge1 + '</div>';
                }else{
                    lst+='<div style="height:var(--t_police);width:var(--t_police);margin:0 auto;display:inline-block;">' + this.__ig1.les_svg.rond_vert1 + '</div>';
                }
                /* cas liste2 3.2 */
                lst+='<span class="" style="">' + this.__ig1.fi2( tup.T0_chx_acces_utilisateur ) + '</span>';
                /* cas liste2 3.2 */
                lst+=' <span class="" style="">' + this.__ig1.fi2( tup.T1_chp_nom_acces ) + '</span>';
                lst+='</td>';
                lst+='</tr>';
            }
            if(lst !== ''){
                o1+='<div class="yy_conteneur_table">';
                o1+='<table>';
                o1+='<tr>';
                o1+='<th>action</th>';
                o1+=/* chi_id_utilisateur */'<th>id</th>';
                o1+=/* combinaison */'<th>actif / nom de connexion</th>';
                o1+=/* combinaison */'<th>accès</th>';
                o1+='</tr>';
                o1+=lst;
                o1+='</table>';
                o1+='</div>';
            }else{
                o1+=this.__ig1.la_liste_est_vide();
            }
        }
        this.__ig1.initialisation_filtre_sous_fenetre2( 'sous_liste2' , o1 , this.DUN_DUNE_ELEMENT_GERE );
        return({"__xst" : __xsu});
    }
    /*
      =============================================================================================================
    */
}
export{utilisateurs2 as utilisateurs2};