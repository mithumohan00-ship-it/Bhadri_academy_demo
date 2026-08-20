import java.util.Scanner;

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String name1 = sc.next();
        String name2 = sc.next();
        for(int i=1; i<=n; i++){
            if(i%2==0){
                System.out.println(i+" "+name1);
            }
            else{
                System.out.println(i+" "+name2);
            }
            //System.out.println(i+" "+ name1,name2);
        }
    } 
        
    }
