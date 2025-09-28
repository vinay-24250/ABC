"""
with open("demo.txt" , "r") as f:
   
    data =f.read()
    new_data = data.replace("java" ,"python")

with open("demo.txt" , "w") as f:
    f.write(new_data)
"""
# with authomatically close the file 

# import os

# os.remove("sample.txt")


def find_by_line(word):
    with open("demo.txt" ,"r") as f:
        data = True
        line =1
        while data:
            data = f.readline()
            if(word in data):
                print(line)
            line+=1
       
    return 1

find_by_line("java")            