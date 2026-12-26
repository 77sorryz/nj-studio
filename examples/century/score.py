"""Score the silent Century master using the shared NJ Studio effects renderer."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"hello-short"))
import sound

CUES=[(0,"land",-4,0),(8,"lock",-11,.2),(53,"tick",-12,-.45),
      (79,"sweep",-5,.95),(100,"snap",-6,.25),(112,"land",-9,0),
      (151,"sweep",-8,-.95),(171,"land",-4,0),(183,"keycap",-10,.3),
      (223,"sweep",-8,.8),(244,"snap",-5,-.1),(255,"lock",-11,.25),
      (302,"sweep",-6,-.9),(335,"land",-3,0),(353,"lock",-8,.18),
      (379,"pop",-11,-.28),(465,"sweep",-10,.65)]

if __name__=="__main__":
    sound.SCORES["century"]=CUES
    sound.master(sys.argv[1],sys.argv[2],"century",480)
