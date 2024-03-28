import { makeStyles } from '@griffel/react';

export const styleClasses = makeStyles({
    page : {
        backgroundColor: '#222', 
        color: '#fff', 
        height: '120%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        flexDirection: 'column'
        

    },

    h1 : {
        fontFamily: "Times New Roman",
        fontSize: '40px',
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: '100%',
    },

    logo : { 
        maxWidth: '100%', 
        maxHeight: '50vh', 
        marginBottom: '20px',
        marginTop: '25px',
        justifyContent : 'center',
        alignItems: 'center',
        paddingTop : '5px',
        paddingBottom : '5px'
    },
    text: {
        fontFamily: "Times New Roman",
        fontSize: '26px',
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: '100%',
    }
})