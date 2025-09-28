with open("demo.txt" ,"r") as f:
   data = f.read()

nums = data.split(",")  
print(nums) 
count =0
for i in range(len(nums)):
   if(int(i)%2==0):
     count +=1

print(count)