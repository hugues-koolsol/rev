const __xer=0;
const __xsu=1;
const __xal=2;
const __xif=3;
const __xdv=4;
const __xst='__xst';
const __xsi='__xsi';
class sql_1400{
    /*
      ================================select=============================================================================
    */
    async sql( tup ){
        const champs0=`
          \`T0\`.\`chi_id_travail\` , \`T0\`.\`chp_resume_travail\` , \`T0\`.\`cht_rev_travail\` , \`T0\`.\`chx_utilisateur_travail\` , \`T0\`.\`chd_dtc_travail\` , 
          \`T0\`.\`chx_projet_travail\` , \`T1\`.\`chx_acces_utilisateur\` , \`T0\`.\`chx_etat_travail\`
        `;
        let sql0='SELECT ' + champs0;
        const from0=`
          FROM  tbl_travaux T0
           LEFT JOIN tbl_utilisateurs T1 ON T1.chi_id_utilisateur = T0.chx_utilisateur_travail
        `;
        sql0+=from0;
        const where0=` WHERE ( \`T0\`.\`chx_etat_travail\` = ` + this.__ig1.__fnt1.sq1( tup.T0_chx_etat_travail , 'T0_chx_etat_travail' ) + `)`;
        sql0+=where0;
    const order0=`
       ORDER BY  \`T0\`.\`chi_id_travail\` ASC`;
    sql0+=order0;
    const plage0=`
        LIMIT ` + this.__ig1.__fnt1.sq1( tup.quantitee , 'quantitee' ) + ` OFFSET 0 `;
    sql0+=plage0;
        /* this.__ig1.ma_trace1('sql_1400 sql0=',sql0); */
        let lignes=[];
        try{
            let statement=await this.__db1.prepare( sql0 );
            lignes=await statement.values();
            await statement.finalize();
        }catch(e){
            return(this.__ig1.traite_erreur_sql( 1400 , e , sql0 , {} ));
        }
        let donnees0=[];
        for(let col of lignes){
            donnees0.push( {
                    "T0_chi_id_travail" : col[0] ,
                    "T0_chp_resume_travail" : col[1] ,
                    "T0_cht_rev_travail" : col[2] ,
                    "T0_chx_utilisateur_travail" : col[3] ,
                    "T0_chd_dtc_travail" : col[4] ,
                    "T0_chx_projet_travail" : col[5] ,
                    "T1_chx_acces_utilisateur" : col[6] ,
                    "T0_chx_etat_travail" : col[7]
                } );
        }
        return({"__xst" : __xsu ,"__xva" : donnees0 ,"sql0" : sql0 ,"where0" : where0});
    }
    /*
      =============================================================================================================
    */
    moi='sql_1400';
    __ig1=null;
    __db1=null;
    /*
      =============================================================================================================
    */
    constructor( __ig1 , __db1 ){
        this.__ig1=__ig1;
        this.__db1=__db1;
    }
}
export{sql_1400 as sql_1400};